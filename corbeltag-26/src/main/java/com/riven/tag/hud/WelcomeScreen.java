package com.riven.tag.hud;

import com.riven.tag.Compat;
import net.minecraft.network.chat.Component;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.Font;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.gui.screens.Screen;

/** Corbel karsilama ekrani - oyun her acildiginda ana menude yalnizca bir kez gosterilir. */
public final class WelcomeScreen extends Screen {
    private static boolean shown;
    private static final int ACCENT = 0xFF8B7BFF;
    private static final int ACCENT2 = 0xFFD58BFF;
    private static final int ACCENT3 = 0xFF6FB6FF;
    private static final int TEXT = 0xFFF1F1F8;
    private static final int MUTED = 0xFF9A9AB4;

    private final Screen parent;
    private final long t0 = System.nanoTime();
    private boolean prevDown = true;
    private boolean prevKey = true;
    private float open;

    private WelcomeScreen(Screen parent) {
        super((Component) Component.literal("Corbel"));
        this.parent = parent;
    }

    /** Ana menu ilk cizildiginde cagrilir; oturum basina bir kez acar. */
    public static void maybeShow(Screen title) {
        if (shown) {
            return;
        }
        shown = true;
        try {
            com.riven.tag.Compat.setScreen(Minecraft.getInstance(), new WelcomeScreen(title));
        } catch (Throwable t) {
            // acilamazsa sessizce gec
        }
    }

    public boolean isPauseScreen() {
        return false;
    }

    public void onClose() {
        com.riven.tag.Compat.setScreen(Minecraft.getInstance(), this.parent);
    }

    private static int mix(int a, int b, float f) {
        f = Math.max(0.0f, Math.min(1.0f, f));
        int a1 = a >>> 24, r1 = a >> 16 & 0xFF, g1 = a >> 8 & 0xFF, b1 = a & 0xFF;
        int a2 = b >>> 24, r2 = b >> 16 & 0xFF, g2 = b >> 8 & 0xFF, b2 = b & 0xFF;
        return (int) (a1 + (a2 - a1) * f) << 24 | (int) (r1 + (r2 - r1) * f) << 16
            | (int) (g1 + (g2 - g1) * f) << 8 | (int) (b1 + (b2 - b1) * f);
    }

    private int fx(int c) {
        return (int) ((c >>> 24) * this.open) << 24 | c & 0xFFFFFF;
    }

    private void rect(GuiGraphicsExtractor g, int x, int y, int w, int h, int c) {
        int a = this.fx(c);
        if (w > 0 && h > 0 && (a >>> 24) > 0) {
            g.fill(x, y, x + w, y + h, a);
        }
    }

    private void rr(GuiGraphicsExtractor g, int x, int y, int w, int h, int r, int c) {
        r = Math.min(r, Math.min(w, h) / 2);
        for (int i = 0; i < r; i++) {
            double dy = r - i - 0.5;
            int in = r - (int) Math.round(Math.sqrt(Math.max(0.0, (double) r * r - dy * dy)));
            this.rect(g, x + in, y + i, w - in * 2, 1, c);
            this.rect(g, x + in, y + h - 1 - i, w - in * 2, 1, c);
        }
        this.rect(g, x, y + r, w, h - r * 2, c);
    }

    private void text(GuiGraphicsExtractor g, Font f, String s, int x, int y, int c) {
        g.text(f, s, x, y, this.fx(c), false);
    }

    private void textC(GuiGraphicsExtractor g, Font f, String s, int cx, int y, int c) {
        this.text(g, f, s, cx - f.width(s) / 2, y, c);
    }

    private void glow(GuiGraphicsExtractor g, int cx, int cy, int radius, int color, int a) {
        for (int k = 6; k >= 1; k--) {
            int r = radius * k / 6;
            this.rr(g, cx - r, cy - r, r * 2, r * 2, r, a << 24 | color & 0xFFFFFF);
        }
    }

    private int titleWidth(Font f, String t) {
        int w = 0;
        for (int i = 0; i < t.length(); i++) {
            w += f.width(String.valueOf(t.charAt(i))) - 1;
        }
        return w;
    }

    private void title(GuiGraphicsExtractor g, Font f, int cx, int y, float s) {
        String t = "Corbel";
        int w = (int) (this.titleWidth(f, t) * s);
        boolean ok = Compat.pushScale(g, (float) (cx - w / 2), (float) y, s);
        int bx = ok ? 0 : cx - w / 2;
        int by = ok ? 0 : y;
        int[][] layers = {{-1, 1, ACCENT3, 0x90}, {1, 1, ACCENT2, 0x90}, {0, 0, 0xFFFFFF, 0xFF}};
        for (int[] L : layers) {
            int x = bx;
            for (int i = 0; i < t.length(); i++) {
                String ch = String.valueOf(t.charAt(i));
                int col = L[3] == 0xFF ? mix(0xFFFFFFFF, 0xFFE0D6FF, i / 5.0f) : L[2];
                this.text(g, f, ch, x + L[0], by + L[1], L[3] << 24 | col & 0xFFFFFF);
                x += f.width(ch) - 1;
            }
        }
        if (ok) {
            Compat.popScale(g);
        }
    }

    private int failures;

    public void render(GuiGraphicsExtractor g, int mx, int my, float delta) {
        try {
            this.renderInner(g, mx, my, delta);
        } catch (Throwable t) {
            if (++this.failures >= 2) {
                this.onClose();
            }
        }
    }

    private void renderInner(GuiGraphicsExtractor g, int mx, int my, float delta) {
        Minecraft mc = Minecraft.getInstance();
        Font font = mc.font;
        long win = mc.getWindow().handle();
        boolean down = com.riven.tag.Compat.mouseDown(win, 0);
        boolean key = com.riven.tag.Compat.keyDown(win, 257) || com.riven.tag.Compat.keyDown(win, 32) || com.riven.tag.Compat.keyDown(win, 335);
        boolean click = down && !this.prevDown;
        boolean press = key && !this.prevKey;
        this.prevDown = down;
        this.prevKey = key;
        float o = Math.min(1.0f, (System.nanoTime() - this.t0) / 4.5E8f);
        this.open = 1.0f - (1.0f - o) * (1.0f - o) * (1.0f - o);

        int sw = this.width;
        int sh = this.height;
        int bands = 40;
        for (int i = 0; i < bands; i++) {
            this.rect(g, 0, sh * i / bands, sw, sh * (i + 1) / bands - sh * i / bands,
                mix(0xE00C0C1E, 0xF0050510, i / (float) (bands - 1)));
        }
        this.glow(g, sw * 22 / 100, sh * 25 / 100, Math.max(60, sh * 40 / 100), ACCENT, 8);
        this.glow(g, sw * 82 / 100, sh * 82 / 100, Math.max(60, sh * 36 / 100), ACCENT2, 7);
        this.glow(g, sw * 76 / 100, sh * 16 / 100, Math.max(40, sh * 22 / 100), ACCENT3, 6);

        int cw = Math.min(sw - 16, 330);
        int ch = Math.min(sh - 16, 196);
        int x = (sw - cw) / 2;
        int y = (sh - ch) / 2 + (int) ((1.0f - this.open) * 14.0f);
        for (int i = 4; i >= 1; i--) {
            this.rr(g, x - i * 2, y - i * 2 + 3, cw + i * 4, ch + i * 4, 9, (0x0E + (4 - i) * 3) << 24);
        }
        this.rr(g, x, y, cw, ch, 8, 0xFF2C2C44);
        this.rr(g, x + 1, y + 1, cw - 2, ch - 2, 7, 0xD2101018);
        for (int i = 0; i < cw - 20; i += 3) {
            float t = i / (float) (cw - 21);
            this.rect(g, x + 10 + i, y, 3, 2, t < 0.5f ? mix(ACCENT3, ACCENT, t * 2) : mix(ACCENT, ACCENT2, (t - 0.5f) * 2));
        }

        int cx = sw / 2;
        this.title(g, font, cx, y + 16, 3.0f);
        this.textC(g, font, "Corbel Tag'e ho\u015f geldin", cx, y + 48, MUTED);

        String[][] rows = {
            {"Sa\u011f Shift", "Mod men\u00fcs\u00fcn\u00fc a\u00e7ar"},
            {"Sa\u011f t\u0131k", "Bir mod\u00fcl\u00fcn ayarlar\u0131n\u0131 a\u00e7ar"},
            {"Konum d\u00fczenle", "G\u00f6stergeleri istedi\u011fin yere s\u00fcr\u00fckler"}
        };
        int ry = y + 66;
        for (String[] r : rows) {
            int lw = font.width(r[0]) + 14;
            this.rr(g, x + 20, ry, lw, 14, 5, 0xFF3A3470);
            this.textC(g, font, r[0], x + 20 + lw / 2, ry + 3, TEXT);
            this.text(g, font, r[1], x + 20 + lw + 8, ry + 3, MUTED);
            ry += 20;
        }

        String label = "Ba\u015fla";
        int bw = Math.max(80, font.width(label) + 40);
        int bh = 20;
        int bx = cx - bw / 2;
        int by = y + ch - bh - 14;
        boolean hv = mx >= bx && mx < bx + bw && my >= by && my < by + bh;
        this.rr(g, bx, by, bw, bh, 6, hv ? ACCENT2 : ACCENT);
        this.textC(g, font, label, cx, by + 6, 0xFFFFFFFF);
        this.textC(g, font, "Enter / bo\u015fluk veya t\u0131kla", cx, by + bh + 3, 0xFF5E5E7A);

        if (press || click && hv) {
            this.onClose();
        }
    }
}
