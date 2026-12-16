/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  com.google.gson.JsonArray
 *  com.google.gson.JsonElement
 *  com.google.gson.JsonObject
 *  com.google.gson.JsonParser
 *  net.fabricmc.loader.api.FabricLoader
 */
package com.riven.tag;

import com.google.gson.JsonArray;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;
import com.google.gson.JsonParser;
import java.io.BufferedReader;
import java.io.IOException;
import java.io.Reader;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.LinkOption;
import java.nio.file.Path;
import java.util.HashSet;
import java.util.Set;
import java.util.UUID;
import net.fabricmc.loader.api.FabricLoader;

public final class RivenTagConfig {
    private static final Set<UUID> BADGED = new HashSet<UUID>();
    private static final String[] BUILTIN_NAMES = new String[]{"rivenbaba", "Cemilll1907", "abbik"};

    private RivenTagConfig() {
    }

    private static void addBuiltIn() {
        for (String string : BUILTIN_NAMES) {
            BADGED.add(UUID.nameUUIDFromBytes(("OfflinePlayer:" + string).getBytes(StandardCharsets.UTF_8)));
        }
    }

    public static boolean isBadged(UUID uUID) {
        return uUID != null && BADGED.contains(uUID);
    }

    public static void reload() {
        BADGED.clear();
        Path path = FabricLoader.getInstance().getConfigDir().resolve("riven-tag.json");
        if (!Files.isRegularFile(path, new LinkOption[0])) {
            return;
        }
        try (BufferedReader bufferedReader = Files.newBufferedReader(path, StandardCharsets.UTF_8);){
            JsonElement jsonElement = JsonParser.parseReader((Reader)bufferedReader);
            if (!jsonElement.isJsonObject()) {
                return;
            }
            JsonObject jsonObject = jsonElement.getAsJsonObject();
            RivenTagConfig.addEntry(jsonObject.get("self"));
            JsonElement jsonElement2 = jsonObject.get("friends");
            if (jsonElement2 != null && jsonElement2.isJsonArray()) {
                JsonArray jsonArray = jsonElement2.getAsJsonArray();
                for (JsonElement jsonElement3 : jsonArray) {
                    RivenTagConfig.addEntry(jsonElement3);
                }
            }
        }
        catch (IOException | RuntimeException exception) {
            // empty catch block
        }
    }

    private static void addEntry(JsonElement jsonElement) {
        if (jsonElement == null || !jsonElement.isJsonObject()) {
            return;
        }
        JsonElement jsonElement2 = jsonElement.getAsJsonObject().get("uuid");
        if (jsonElement2 == null) {
            return;
        }
        try {
            BADGED.add(UUID.fromString(jsonElement2.getAsString()));
        }
        catch (IllegalArgumentException illegalArgumentException) {
            // empty catch block
        }
    }
}

