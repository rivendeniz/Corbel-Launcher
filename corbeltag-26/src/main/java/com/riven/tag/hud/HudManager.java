/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  com.google.gson.Gson
 *  com.google.gson.GsonBuilder
 *  com.google.gson.JsonElement
 *  com.google.gson.JsonObject
 *  com.google.gson.JsonParser
 *  net.fabricmc.loader.api.FabricLoader
 *  net.minecraft.client.Minecraft
 *  net.minecraft.client.gui.GuiGraphicsExtractor
 *  net.minecraft.client.gui.screens.Screen
 *  org.lwjgl.glfw.GLFW
 */
package com.riven.tag.hud;

import com.google.gson.Gson;
import com.google.gson.GsonBuilder;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import com.riven.tag.hud.AutoClicker;
import com.riven.tag.hud.Extr2;
import com.riven.tag.hud.HudModule;
import com.riven.tag.hud.Modules;
import com.riven.tag.hud.Palette;
import com.riven.tag.hud.RivenMenuScreen;
import java.io.BufferedReader;
import java.io.BufferedWriter;
import java.io.Reader;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.LinkOption;
import java.nio.file.OpenOption;
import java.nio.file.Path;
import java.util.ArrayDeque;
import java.util.List;
import java.util.Map;
import net.fabricmc.loader.api.FabricLoader;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.gui.screens.Screen;

public final class HudManager {
    public static final List<HudModule> MODULES = Extr2.build(new HudModule[]{new Modules.Fps(), new Modules.Keystrokes(), new Modules.Cps(), new Modules.Ping(), new Modules.Coords(), new Modules.Speed(), new Modules.Clock(), new Modules.Session(), new Modules.Ram(), new Modules.Server(), new Modules.WorldTime(), new Modules.Armor()});
    private static final Gson GSON = new GsonBuilder().setPrettyPrinting().create();
    private static final long START = System.currentTimeMillis();
    private static final ArrayDeque<Long> LEFT = new ArrayDeque();
    private static final ArrayDeque<Long> RIGHT = new ArrayDeque();
    private static boolean prevLeft;
    private static boolean prevRight;
    private static boolean prevMenuKey;
    private static long fpsStart;
    private static int frames;
    private static int fps;
    private static long speedT;
    private static double speedX;
    private static double speedZ;
    private static double speed;

    private HudManager() {
    }

    public static int fps() {
        return fps;
    }

    public static int leftCps() {
        return LEFT.size();
    }

    public static int rightCps() {
        return RIGHT.size();
    }

    public static double speed() {
        return speed;
    }

    public static long sessionSeconds() {
        return (System.currentTimeMillis() - START) / 1000L;
    }

    private static void prune(ArrayDeque<Long> q, long now) {
        while (!q.isEmpty() && now - q.peekFirst() > 1000L) {
            q.removeFirst();
        }
    }

    private static void measure(Minecraft mc) {
        long nowMs = System.currentTimeMillis();
        boolean left = mc.options.keyAttack.isDown();
        boolean right = mc.options.keyUse.isDown();
        if (left && !prevLeft) {
            LEFT.addLast(nowMs);
        }
        if (right && !prevRight) {
            RIGHT.addLast(nowMs);
        }
        prevLeft = left;
        prevRight = right;
        HudManager.prune(LEFT, nowMs);
        HudManager.prune(RIGHT, nowMs);
        long now = System.nanoTime();
        ++frames;
        if (now - fpsStart >= 500000000L) {
            fps = (int)((long)frames * 1000000000L / (now - fpsStart));
            frames = 0;
            fpsStart = now;
        }
        if (mc.player != null && now - speedT >= 250000000L) {
            double dx = mc.player.getX() - speedX;
            double dz = mc.player.getZ() - speedZ;
            double dt = (double)(now - speedT) / 1.0E9;
            double v = Math.sqrt(dx * dx + dz * dz) / dt;
            speed = v > 200.0 ? 0.0 : v;
            speedX = mc.player.getX();
            speedZ = mc.player.getZ();
            speedT = now;
        }
    }

    public static void render(GuiGraphicsExtractor ctx) {
        boolean menuKey;
        AutoClicker.tick();
        Minecraft mc = Minecraft.getInstance();
        if (mc == null || mc.player == null || mc.options == null) {
            return;
        }
        HudManager.measure(mc);
        boolean bl = menuKey = com.riven.tag.Compat.keyDown(mc.getWindow().handle(), 344);
        if (menuKey && !prevMenuKey && com.riven.tag.Compat.screen(mc) == null) {
            com.riven.tag.Compat.setScreen(mc, (Screen)new RivenMenuScreen());
        }
        prevMenuKey = menuKey;
        if (com.riven.tag.Compat.hudHidden(mc) || com.riven.tag.Compat.screen(mc) instanceof RivenMenuScreen) {
            return;
        }
        for (HudModule m : MODULES) {
            if (!m.enabled) continue;
            m.draw(ctx, mc);
        }
    }

    private static Path path() {
        return FabricLoader.getInstance().getConfigDir().resolve("riven-hud.json");
    }

    public static void load() {
        Path path = HudManager.path();
        if (!Files.isRegularFile(path, new LinkOption[0])) {
            return;
        }
        try (BufferedReader reader = Files.newBufferedReader(path, StandardCharsets.UTF_8);){
            JsonElement root = JsonParser.parseReader((Reader)reader);
            if (!root.isJsonObject() || !root.getAsJsonObject().has("modules")) {
                return;
            }
            JsonObject modules = root.getAsJsonObject().getAsJsonObject("modules");
            for (HudModule m : MODULES) {
                if (!modules.has(m.id) || !modules.get(m.id).isJsonObject()) continue;
                JsonObject o = modules.getAsJsonObject(m.id);
                m.enabled = HudManager.bool(o, "enabled", m.enabled);
                m.x = HudManager.clamp(HudManager.num(o, "x", m.x));
                m.y = HudManager.clamp(HudManager.num(o, "y", m.y));
                m.colorIndex = Math.floorMod(HudManager.num(o, "color", m.colorIndex), Palette.count());
                m.background = HudManager.bool(o, "background", m.background);
                m.bgAlpha = Math.max(0, Math.min(100, HudManager.num(o, "bgAlpha", m.bgAlpha)));
                m.shadow = HudManager.bool(o, "shadow", m.shadow);
                if (!o.has("flags") || !o.get("flags").isJsonObject()) continue;
                JsonObject f = o.getAsJsonObject("flags");
                for (String key : m.flags.keySet()) {
                    m.flags.put(key, HudManager.bool(f, key, m.flags.get(key)));
                }
            }
        }
        catch (Exception exception) {
            // empty catch block
        }
    }

    public static void save() {
        try {
            JsonObject root = new JsonObject();
            root.addProperty("version", (Number)2);
            JsonObject modules = new JsonObject();
            for (HudModule m : MODULES) {
                JsonObject o = new JsonObject();
                o.addProperty("enabled", Boolean.valueOf(m.enabled));
                o.addProperty("x", (Number)m.x);
                o.addProperty("y", (Number)m.y);
                o.addProperty("color", (Number)m.colorIndex);
                o.addProperty("background", Boolean.valueOf(m.background));
                o.addProperty("bgAlpha", (Number)m.bgAlpha);
                o.addProperty("shadow", Boolean.valueOf(m.shadow));
                JsonObject f = new JsonObject();
                for (Map.Entry<String, Boolean> e : m.flags.entrySet()) {
                    f.addProperty(e.getKey(), e.getValue());
                }
                o.add("flags", (JsonElement)f);
                modules.add(m.id, (JsonElement)o);
            }
            root.add("modules", (JsonElement)modules);
            try (BufferedWriter writer = Files.newBufferedWriter(HudManager.path(), StandardCharsets.UTF_8, new OpenOption[0]);){
                GSON.toJson((JsonElement)root, (Appendable)writer);
            }
        }
        catch (Exception exception) {
            // empty catch block
        }
    }

    private static boolean bool(JsonObject o, String k, boolean d) {
        try {
            return o.has(k) ? o.get(k).getAsBoolean() : d;
        }
        catch (RuntimeException e) {
            return d;
        }
    }

    private static int num(JsonObject o, String k, int d) {
        try {
            return o.has(k) ? o.get(k).getAsInt() : d;
        }
        catch (RuntimeException e) {
            return d;
        }
    }

    private static int clamp(int v) {
        return Math.max(0, Math.min(v, 4000));
    }

    static {
        fpsStart = System.nanoTime();
        speedT = System.nanoTime();
    }
}

