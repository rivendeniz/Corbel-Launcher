package com.riven.tag;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.ArrayList;
import java.util.List;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import net.minecraft.client.Minecraft;
import net.minecraft.client.server.IntegratedServer;
import net.minecraft.util.HttpUtil;
import net.minecraft.world.level.GameType;

/**
 * Lightweight bridge between the Corbel Fabric mod and the local Corbel Launcher IPC.
 * Never bypasses authentication and degrades gracefully when launched outside Corbel Launcher.
 */
public final class CoopBridge {
    private static final String IPC_URL = System.getProperty("corbel.coop.url", "");
    private static final String IPC_TOKEN = System.getProperty("corbel.coop.token", "");
    private static final String MC_VERSION = System.getProperty("corbel.coop.version", "26.1.2");
    private static final HttpClient CLIENT = HttpClient.newBuilder()
        .connectTimeout(Duration.ofSeconds(3))
        .build();

    private static volatile boolean sharing;
    private static volatile IntegratedServer published;
    private static final ThreadLocal<Boolean> loopback = ThreadLocal.withInitial(() -> false);
    public static boolean localOnly() { return loopback.get(); }
    public static void stopped(IntegratedServer server) {
        if (published == server) {
            published = null;
            stopShare();
        }
    }
    private static volatile String lastStatus = "Hazır";
    private static volatile String lastJoinCode = "";
    private static volatile List<FriendEntry> cachedFriends = List.of();

    public record FriendEntry(String uid, String name, boolean online) {}

    private CoopBridge() {}

    public static boolean isAvailable() {
        return !IPC_URL.isBlank() && !IPC_TOKEN.isBlank();
    }

    public static boolean isSharing() {
        return sharing;
    }

    public static String getLastStatus() {
        return lastStatus;
    }

    public static String getLastJoinCode() {
        return lastJoinCode;
    }

    public static List<FriendEntry> getCachedFriends() {
        return cachedFriends;
    }

    public static void toggleShare(Minecraft mc) {
        if (sharing) {
            stopShare();
            return;
        }
        startShare(mc);
    }

    public static void startShare(Minecraft mc) {
        if (!isAvailable()) {
            lastStatus = "Corbel Launcher bağlantısı yok";
            return;
        }
        IntegratedServer server = mc.getSingleplayerServer();
        if (server == null) {
            lastStatus = "Yalnızca tek oyunculu dünyada paylaşılabilir";
            return;
        }
        int port;
        if (server.isPublished() && server.getPort() > 0) {
            if (server != published) {
                lastStatus = "LAN açık. Dünyayı kapatıp yeniden aç.";
                return;
            }
            port = server.getPort();
        } else {
            port = HttpUtil.getAvailablePort();
            GameType mode = server.getDefaultGameType();
            boolean ok;
            loopback.set(true);
            try {
                ok = server.publishServer(mode != null ? mode : GameType.SURVIVAL, false, port);
            } finally { loopback.remove(); }
            if (ok) published = server;
            if (!ok) {
                lastStatus = "Yerel sunucu açılamadı";
                return;
            }
        }
        String worldName = server.getWorldData().getLevelName();
        String json = "{\"world_name\":\"" + esc(worldName)
            + "\",\"lan_port\":" + port
            + ",\"mc_version\":\"" + esc(MC_VERSION) + "\"}";
        lastStatus = "Launcher bağlantısı bekleniyor…";
        sendPostAsync("/together/share", json, resp -> {
            if (published != server) return;
            if (resp != null && resp.statusCode() == 200) {
                sharing = true;
                lastStatus = "Together hazır (yerel :" + port + ")";
            } else {
                sharing = false;
                lastStatus = "Launcher’da Together hesabına giriş yap";
            }
        });
    }

    public static void stopShare() {
        sharing = false;
        lastJoinCode = "";
        if (!isAvailable()) {
            lastStatus = "Paylaşım kapalı";
            return;
        }
        sendPostAsync("/together/stop", "{}", resp -> lastStatus = "Paylaşım durduruldu");
    }

    public static void refreshFriendsAsync(Runnable onDone) {
        if (!isAvailable()) {
            lastStatus = "Corbel Launcher bağlantısı yok";
            if (onDone != null) onDone.run();
            return;
        }
        HttpRequest req = HttpRequest.newBuilder()
            .uri(URI.create(IPC_URL + "/together/friends"))
            .header("X-Corbel-Coop-Token", IPC_TOKEN)
            .timeout(Duration.ofSeconds(4))
            .GET()
            .build();
        CLIENT.sendAsync(req, HttpResponse.BodyHandlers.ofString())
            .whenComplete((resp, err) -> {
                if (err == null && resp != null && resp.statusCode() == 200) {
                    cachedFriends = parseFriends(resp.body());
                }
                if (onDone != null) onDone.run();
            });
    }

    public static void inviteFriendAsync(FriendEntry friend, Runnable onDone) {
        if (!isAvailable()) {
            lastStatus = "Corbel Launcher bağlantısı yok";
            if (onDone != null) onDone.run();
            return;
        }
        String json = "{\"to_uid\":\"" + esc(friend.uid())
            + "\",\"to_name\":\"" + esc(friend.name())
            + "\",\"ttl_secs\":600}";
        sendPostAsync("/together/invite", json, resp -> {

            if (resp != null && resp.statusCode() == 200) {
                String code = extractJsonString(resp.body(), "join_code");
                lastJoinCode = code;
                lastStatus = friend.name() + " için davet sıraya alındı";
            } else {
                lastStatus = "Davet oluşturulamadı (önce dünyayı paylaş)";
            }
            if (onDone != null) onDone.run();
        });
    }

    private static void sendPostAsync(String path, String jsonBody, java.util.function.Consumer<HttpResponse<String>> cb) {
        HttpRequest req = HttpRequest.newBuilder()
            .uri(URI.create(IPC_URL + path))
            .header("Content-Type", "application/json")
            .header("X-Corbel-Coop-Token", IPC_TOKEN)
            .timeout(Duration.ofSeconds(6))
            .POST(HttpRequest.BodyPublishers.ofString(jsonBody))
            .build();
        CLIENT.sendAsync(req, HttpResponse.BodyHandlers.ofString())
            .whenComplete((resp, err) -> cb.accept(err == null ? resp : null));
    }

    private static String esc(String s) {
        if (s == null) return "";
        return s.replace("\\", "\\\\").replace("\"", "\\\"").replace("\n", "").replace("\r", "");
    }

    private static List<FriendEntry> parseFriends(String json) {
        List<FriendEntry> list = new ArrayList<>();
        int idx = json.indexOf("\"friends\":[");
        if (idx < 0) return list;
        int end = json.indexOf(']', idx);
        if (end < 0) return list;
        String section = json.substring(idx, end);
        Pattern objPat = Pattern.compile("\\{[^}]*\\}");
        Matcher m = objPat.matcher(section);
        while (m.find()) {
            String obj = m.group();
            String uid = extractJsonString(obj, "uid");
            String name = extractJsonString(obj, "name");
            boolean online = obj.contains("\"online\":true");
            if (!name.isEmpty()) {
                list.add(new FriendEntry(uid, name, online));
            }
        }
        return list;
    }

    private static String extractJsonString(String json, String key) {
        Pattern p = Pattern.compile("\"" + Pattern.quote(key) + "\"\\s*:\\s*\"([^\"]*)\"");
        Matcher m = p.matcher(json);
        return m.find() ? m.group(1) : "";
    }
}
