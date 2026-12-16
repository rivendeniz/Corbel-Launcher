/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  net.fabricmc.loader.api.FabricLoader
 */
package com.riven.tag.hud;

import com.riven.tag.hud.AutoClicker;
import java.nio.file.Files;
import java.nio.file.LinkOption;
import java.nio.file.OpenOption;
import java.nio.file.Path;
import net.fabricmc.loader.api.FabricLoader;

public final class PanelDrag {
    private static final int LEFT_W = 176;
    private static final int RIGHT_W = 200;
    private static final int LEFT_HEAD = 32;
    private static final int RIGHT_HEAD = 24;
    private static int lx = 124;
    private static int ly = 4;
    private static int rx = Integer.MIN_VALUE;
    private static int ry = 8;
    private static int drag;
    private static int offX;
    private static int offY;

    private PanelDrag() {
    }

    private static int clamp(int n, int n2, int n3) {
        return Math.max(n2, Math.min(n3, n));
    }

    public static int lx(int n) {
        return PanelDrag.clamp(lx, 0, Math.max(0, n - 60));
    }

    public static int ly(int n) {
        return PanelDrag.clamp(ly, 0, Math.max(0, n - 30));
    }

    public static int rx(int n) {
        return PanelDrag.clamp(rx == Integer.MIN_VALUE ? n - 8 - 200 : rx, 0, Math.max(0, n - 60));
    }

    public static int ry(int n) {
        return PanelDrag.clamp(ry, 0, Math.max(0, n - 30));
    }

    private static boolean in(int n, int n2, int n3, int n4, int n5, int n6) {
        return n >= n3 && n < n3 + n5 && n2 >= n4 && n2 < n4 + n6;
    }

    public static int tick(int n, int n2, int n3, int n4, int n5, int n6) {
        n4 = AutoClicker.input(n, n2, n3, n4, n5, n6);
        if (drag != 0) {
            if (n3 == 0) {
                drag = 0;
                PanelDrag.save();
                return 0;
            }
            if (drag == 1) {
                lx = PanelDrag.clamp(n - offX, 0, Math.max(0, n5 - 60));
                ly = PanelDrag.clamp(n2 - offY, 0, Math.max(0, n6 - 30));
            } else {
                rx = PanelDrag.clamp(n - offX, 0, Math.max(0, n5 - 60));
                ry = PanelDrag.clamp(n2 - offY, 0, Math.max(0, n6 - 30));
            }
            return 0;
        }
        if (n4 != 0) {
            int n7;
            int n8 = PanelDrag.lx(n5);
            if (PanelDrag.in(n, n2, n8, n7 = PanelDrag.ly(n6), 176, 32)) {
                drag = 1;
                offX = n - n8;
                offY = n2 - n7;
                return 0;
            }
            n8 = PanelDrag.rx(n5);
            if (PanelDrag.in(n, n2, n8, n7 = PanelDrag.ry(n6), 200, 24)) {
                drag = 2;
                offX = n - n8;
                offY = n2 - n7;
                return 0;
            }
        }
        return n4;
    }

    private static Path file() {
        return FabricLoader.getInstance().getConfigDir().resolve("riven-hud-panels.txt");
    }

    private static void load() {
        try {
            Path path = PanelDrag.file();
            if (!Files.isRegularFile(path, new LinkOption[0])) {
                return;
            }
            String[] stringArray = Files.readString(path).trim().split(",");
            lx = Integer.parseInt(stringArray[0].trim());
            ly = Integer.parseInt(stringArray[1].trim());
            rx = Integer.parseInt(stringArray[2].trim());
            ry = Integer.parseInt(stringArray[3].trim());
        }
        catch (Throwable throwable) {
            // empty catch block
        }
    }

    private static void save() {
        try {
            Files.writeString(PanelDrag.file(), (CharSequence)(lx + "," + ly + "," + rx + "," + ry), new OpenOption[0]);
        }
        catch (Throwable throwable) {
            // empty catch block
        }
    }

    static {
        PanelDrag.load();
    }
}

