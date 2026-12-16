/*
 * Decompiled with CFR 0.152.
 */
package com.riven.tag.hud;

public final class Palette {
    public static final String[] NAMES = new String[]{"Beyaz", "Ye\u015fil", "Camg\u00f6be\u011fi", "Mavi", "Mor", "Pembe", "K\u0131rm\u0131z\u0131", "Turuncu", "Sar\u0131", "G\u00f6kku\u015fa\u011f\u0131"};
    private static final int[] RGB = new int[]{0xFFFFFF, 0x55FF55, 0x55FFFF, 0x5599FF, 11691775, 16737970, 0xFF5555, 0xFFAA00, 0xFFFF55, 0};

    private Palette() {
    }

    public static int count() {
        return NAMES.length;
    }

    public static String name(int index) {
        return NAMES[Math.floorMod(index, NAMES.length)];
    }

    public static int rgb(int index) {
        int i = Math.floorMod(index, NAMES.length);
        return i == NAMES.length - 1 ? Palette.rainbow() : RGB[i];
    }

    private static int rainbow() {
        float h = (float)(System.currentTimeMillis() % 3000L) / 3000.0f;
        float s = 0.75f;
        float v = 1.0f;
        float scaled = h * 6.0f;
        int sector = (int)scaled;
        float f = scaled - (float)sector;
        float p = v * (1.0f - s);
        float q = v * (1.0f - s * f);
        float t = v * (1.0f - s * (1.0f - f));
        float r;
        float g;
        float b;
        switch (sector % 6) {
            case 0: r = v; g = t; b = p; break;
            case 1: r = q; g = v; b = p; break;
            case 2: r = p; g = v; b = t; break;
            case 3: r = p; g = q; b = v; break;
            case 4: r = t; g = p; b = v; break;
            default: r = v; g = p; b = q; break;
        }
        return (int)(r * 255.0f) << 16 | (int)(g * 255.0f) << 8 | (int)(b * 255.0f);
    }
}
