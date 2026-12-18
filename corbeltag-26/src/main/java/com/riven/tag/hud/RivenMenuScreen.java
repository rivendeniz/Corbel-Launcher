package com.riven.tag.hud;

import com.riven.tag.Compat;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import net.minecraft.network.chat.Component;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.Font;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.gui.screens.Screen;
import org.lwjgl.glfw.GLFW;

/**
 * Corbel mod menusu (v1.7)
 *  - Buyuk, yari saydam pencere, asagi kaydirilabilir modul izgarasi
 *  - Sol tik: ac/kapat  |  Sag tik: modulun ayar sayfasi (sol ustte "Geri" butonu)
 *  - Yesil yok: mor / pembe / mavi vurgu
 */
public final class RivenMenuScreen extends Screen {
    private static final int WIN = 0xD0101018;
    private static final int HEAD = 0xE0171724;
    private static final int PANE = 0x90161624;
    private static final int CARD = 0xB01C1C2C;
    private static final int CARD_HOVER = 0xC82A2A42;
    private static final int BORDER = 0xFF2C2C44;
    private static final int ACCENT = 0xFF8B7BFF;
    private static final int ACCENT2 = 0xFFD58BFF;
    private static final int ACCENT3 = 0xFF6FB6FF;
    private static final int ACCENT_DIM = 0xFF3A3470;
    private static final int TEXT = 0xFFF1F1F8;
    private static final int MUTED = 0xFF9A9AB4;
    private static final int OFF = 0xFF3C3C56;
    private static final int DANGER = 0xFFFF5C70;

    private static final String[] TABS = new String[]{"T\u00fcm\u00fc", "Performans", "Sava\u015f", "D\u00fcnya", "Ara\u00e7lar"};
    private static final int HH = 36;
    private static final int FOOT = 20;
    private static final int CARD_H = 40;
    private static final int GAP = 8;

    private final List<Hit> hits = new ArrayList<Hit>();
    private final Map<HudModule, float[]> anim = new HashMap<HudModule, float[]>();
    private HudModule selected = HudManager.MODULES.get(0);
    private HudModule dragging;
    private HudModule sliding;
    private int dragDx;
    private int dragDy;
    private int tab;
    private int page;
    private boolean edit;
    private int ox;
    private int oy;
    private boolean winDrag;
    private int winDx;
    private int winDy;
    private boolean prevDown = true;
    private boolean prevRight = true;
    private boolean prevShift = true;
    private final long t0 = System.nanoTime();
    private long last = System.nanoTime();
    private long pageT = System.nanoTime();
    private float open;
    private float fade = 1.0f;
    private int mouseX;
    private int mouseY;

    private float listScroll;
    private float listScrollV;
    private float listMax;
    private float setScroll;
    private float setScrollV;
    private float setMax;

    private int sbDrag;
    private int sbY;
    private int sbH;
    private int sbThumb;

    private int slX;
    private int slW;

    private boolean clip;
    private int cx0;
    private int cy0;
    private int cw0;
    private int ch0;

    public RivenMenuScreen() {
        super((Component) Component.literal("Corbel"));
        for (HudModule m : HudManager.MODULES) {
            if (hidden(m)) {
                m.enabled = false;
            }
        }
    }

    public boolean isPauseScreen() {
        return false;
    }

    public void removed() {
        HudManager.save();
        super.removed();
    }

    /** Fare tekerlegi: liste veya ayar sayfasini kaydirir. */
    public boolean mouseScrolled(double mx, double my, double hAmount, double vAmount) {
        float d = (float) (-vAmount * 28.0);
        if (this.page == 0) {
            this.listScroll += d;
        } else {
            this.setScroll += d;
        }
        return true;
    }

    // ------------------------------------------------------------ yardimcilar
    private static float clamp01(float f) {
        return f < 0.0f ? 0.0f : Math.min(f, 1.0f);
    }

    private static int mix(int a, int b, float f) {
        f = clamp01(f);
        int a1 = a >>> 24, r1 = a >> 16 & 0xFF, g1 = a >> 8 & 0xFF, b1 = a & 0xFF;
        int a2 = b >>> 24, r2 = b >> 16 & 0xFF, g2 = b >> 8 & 0xFF, b2 = b & 0xFF;
        return (int) (a1 + (a2 - a1) * f) << 24 | (int) (r1 + (r2 - r1) * f) << 16
            | (int) (g1 + (g2 - g1) * f) << 8 | (int) (b1 + (b2 - b1) * f);
    }

    private static int alpha(int color, int a) {
        return a << 24 | color & 0xFFFFFF;
    }

    private int fx(int color) {
        int a = (int) ((color >>> 24) * this.open * this.fade);
        return a << 24 | color & 0xFFFFFF;
    }

    private void rect(GuiGraphicsExtractor g, int x, int y, int w, int h, int color) {
        if (w > 0 && h > 0 && (color >>> 24) > 0) {
            int c = this.fx(color);
            if ((c >>> 24) > 0) {
                g.fill(x, y, x + w, y + h, c);
            }
        }
    }

    private static int inset(int r, int i) {
        double dy = r - i - 0.5;
        return r - (int) Math.round(Math.sqrt(Math.max(0.0, (double) r * r - dy * dy)));
    }

    private void rr(GuiGraphicsExtractor g, int x, int y, int w, int h, int r, int color) {
        if (w <= 0 || h <= 0) {
            return;
        }
        r = Math.min(r, Math.min(w, h) / 2);
        for (int i = 0; i < r; i++) {
            int in = inset(r, i);
            this.rect(g, x + in, y + i, w - in * 2, 1, color);
            this.rect(g, x + in, y + h - 1 - i, w - in * 2, 1, color);
        }
        this.rect(g, x, y + r, w, h - r * 2, color);
    }

    private void ring(GuiGraphicsExtractor g, int x, int y, int w, int h, int r, int color) {
        if (w <= 2 || h <= 2) {
            return;
        }
        r = Math.min(r, Math.min(w, h) / 2);
        int prev = 0;
        for (int i = 0; i < r; i++) {
            int in = inset(r, i);
            if (i == 0) {
                this.rect(g, x + in, y, w - in * 2, 1, color);
                this.rect(g, x + in, y + h - 1, w - in * 2, 1, color);
            } else {
                int run = Math.max(1, prev - in);
                this.rect(g, x + in, y + i, run, 1, color);
                this.rect(g, x + w - in - run, y + i, run, 1, color);
                this.rect(g, x + in, y + h - 1 - i, run, 1, color);
                this.rect(g, x + w - in - run, y + h - 1 - i, run, 1, color);
            }
            prev = in;
        }
        this.rect(g, x, y + r, 1, h - r * 2, color);
        this.rect(g, x + w - 1, y + r, 1, h - r * 2, color);
    }

    private void box(GuiGraphicsExtractor g, int x, int y, int w, int h, int r, int fill, int border) {
        this.rr(g, x, y, w, h, r, fill);
        this.ring(g, x, y, w, h, r, border);
    }

    private void hgrad(GuiGraphicsExtractor g, int x, int y, int w, int h, int c1, int c2, int c3) {
        int step = 3;
        for (int i = 0; i < w; i += step) {
            float t = w <= 1 ? 0.0f : (float) i / (float) (w - 1);
            int c = t < 0.5f ? mix(c1, c2, t * 2.0f) : mix(c2, c3, (t - 0.5f) * 2.0f);
            this.rect(g, x + i, y, Math.min(step, w - i), h, c);
        }
    }

    private void text(GuiGraphicsExtractor g, Font f, String s, int x, int y, int color) {
        g.text(f, s, x, y, this.fx(color), false);
    }

    private void bold(GuiGraphicsExtractor g, Font f, String s, int x, int y, int color) {
        g.text(f, s, x, y, this.fx(color), false);
        g.text(f, s, x + 1, y, this.fx(color), false);
    }

    private void textR(GuiGraphicsExtractor g, Font f, String s, int xRight, int y, int color) {
        this.text(g, f, s, xRight - f.width(s), y, color);
    }

    private void textC(GuiGraphicsExtractor g, Font f, String s, int cx, int y, int color) {
        this.text(g, f, s, cx - f.width(s) / 2, y, color);
    }

    private static String fit(Font f, String s, int maxW) {
        if (f.width(s) <= maxW) {
            return s;
        }
        while (s.length() > 2 && f.width(s + "..") > maxW) {
            s = s.substring(0, s.length() - 1);
        }
        return s + "..";
    }

    private static List<String> wrap(Font f, String s, int maxW, int maxLines) {
        List<String> out = new ArrayList<String>();
        StringBuilder cur = new StringBuilder();
        for (String word : s.split(" ")) {
            String t = cur.length() == 0 ? word : cur + " " + word;
            if (f.width(t) > maxW && cur.length() > 0) {
                out.add(cur.toString());
                cur = new StringBuilder(word);
            } else {
                cur = new StringBuilder(t);
            }
        }
        if (cur.length() > 0) {
            out.add(cur.toString());
        }
        while (out.size() > maxLines) {
            out.remove(out.size() - 1);
        }
        return out;
    }

    private static boolean in(int px, int py, int x, int y, int w, int h) {
        return px >= x && px < x + w && py >= y && py < y + h;
    }

    private float[] st(HudModule m) {
        return this.anim.computeIfAbsent(m, k -> new float[2]);
    }

    private static boolean hidden(HudModule m) {
        return "autoclicker".equals(m.id);
    }

    private static int cat(HudModule m) {
        return switch (m.id) {
            case "fps", "framestats", "ping", "ram", "server", "fpsgrafik", "sistem", "fpsdusuk", "karegrafik",
                 "bellekgrafik", "gc", "cpu", "grafikayar", "fpsrekor", "jvmsure", "bellektahsis", "isletim", "thread" -> 1;
            case "keystrokes", "cps", "clicks", "autoclicker", "armor", "durability", "vitals", "esyaadedi", "canuyari",
                 "aclikuyari", "zirhuyari", "zirhozet", "hareket", "savaspaneli", "cpsrekor", "hizrekor" -> 2;
            case "fullbright", "zoom", "filigran", "ipucu", "yeniyil", "saat12", "haftasi" -> 4;
            default -> 3;
        };
    }

    private List<HudModule> view() {
        List<HudModule> out = new ArrayList<HudModule>();
        for (HudModule m : HudManager.MODULES) {
            if (hidden(m) || this.tab != 0 && cat(m) != this.tab) {
                continue;
            }
            out.add(m);
        }
        return out;
    }

    private int count(int t) {
        int n = 0;
        for (HudModule m : HudManager.MODULES) {
            if (!hidden(m) && (t == 0 || cat(m) == t)) {
                n++;
            }
        }
        return n;
    }

    private void hit(int x, int y, int w, int h, Runnable left, Runnable right) {
        if (this.clip) {
            int x2 = Math.min(x + w, this.cx0 + this.cw0);
            int y2 = Math.min(y + h, this.cy0 + this.ch0);
            x = Math.max(x, this.cx0);
            y = Math.max(y, this.cy0);
            w = x2 - x;
            h = y2 - y;
        }
        if (w > 0 && h > 0) {
            this.hits.add(new Hit(x, y, w, h, left, right));
        }
    }

    private void clipOn(GuiGraphicsExtractor g, int x, int y, int w, int h) {
        try {
            g.enableScissor(x, y, x + w, y + h);
        } catch (Throwable t) {
            // kirpma desteklenmiyorsa devam et
        }
        this.clip = true;
        this.cx0 = x;
        this.cy0 = y;
        this.cw0 = w;
        this.ch0 = h;
    }

    private void clipOff(GuiGraphicsExtractor g) {
        try {
            g.disableScissor();
        } catch (Throwable t) {
            // yok say
        }
        this.clip = false;
    }

    private boolean push(GuiGraphicsExtractor g, float x, float y, float s) {
        return Compat.pushScale(g, x, y, s);
    }

    private void pop(GuiGraphicsExtractor g) {
        Compat.popScale(g);
    }

    /** "Corbel" - harfler hafif ic ice, katmanli, mor/pembe/mavi tonlu. */
    private int title(GuiGraphicsExtractor g, Font f, int x, int y, float s) {
        String t = "Corbel";
        boolean ok = this.push(g, x, y, s);
        int bx = ok ? 0 : x;
        int by = ok ? 0 : y;
        int[][] layers = new int[][]{{-1, 1, ACCENT3, 0x90}, {1, 1, ACCENT2, 0x90}, {0, 0, 0xFFFFFF, 0xFF}};
        int total = 0;
        for (int[] L : layers) {
            int cx = bx;
            for (int i = 0; i < t.length(); i++) {
                String ch = String.valueOf(t.charAt(i));
                int col = L[3] == 0xFF ? mix(0xFFFFFFFF, 0xFFE0D6FF, i / 5.0f) : L[2];
                this.text(g, f, ch, cx + L[0], by + L[1], alpha(col, L[3]));
                cx += f.width(ch) - 1;
            }
            total = cx - bx;
        }
        if (ok) {
            this.pop(g);
        }
        return (int) (total * (ok ? s : 1.0f));
    }

    // ------------------------------------------------------------ arka plan
    private void glow(GuiGraphicsExtractor g, int cx, int cy, int radius, int color, int a) {
        for (int k = 6; k >= 1; k--) {
            int r = radius * k / 6;
            this.rr(g, cx - r, cy - r, r * 2, r * 2, r, alpha(color, a));
        }
    }

    private void backdrop(GuiGraphicsExtractor g, int sw, int sh) {
        int bands = 48;
        for (int i = 0; i < bands; i++) {
            int y0 = sh * i / bands;
            int y1 = sh * (i + 1) / bands;
            float t = (float) i / (float) (bands - 1);
            this.rect(g, 0, y0, sw, y1 - y0, mix(0x9C0C0C1E, 0xCC050510, t));
        }
        this.glow(g, sw * 20 / 100, sh * 22 / 100, Math.max(60, sh * 38 / 100), ACCENT, 7);
        this.glow(g, sw * 84 / 100, sh * 86 / 100, Math.max(60, sh * 34 / 100), ACCENT2, 6);
        this.glow(g, sw * 78 / 100, sh * 14 / 100, Math.max(40, sh * 20 / 100), ACCENT3, 5);
        int v = Math.max(8, sw / 14);
        for (int i = 0; i < v; i += 2) {
            int a = (int) (0x46 * (1.0f - (float) i / v));
            this.rect(g, i, 0, 2, sh, alpha(0x000008, a));
            this.rect(g, sw - i - 2, 0, 2, sh, alpha(0x000008, a));
        }
    }

    // ------------------------------------------------------------ ana cizim
    private int failures;

    public void extractRenderState(GuiGraphicsExtractor g, int mx, int my, float delta) {
        try {
            this.renderInner(g, mx, my, delta);
        } catch (Throwable t) {
            if (++this.failures >= 3) {
                this.onClose();
            }
        }
    }

    private void renderInner(GuiGraphicsExtractor g, int mx, int my, float delta) {
        Minecraft mc = Minecraft.getInstance();
        Font font = mc.font;
        long win = mc.getWindow().handle();
        boolean down = GLFW.glfwGetMouseButton(win, 0) == 1;
        boolean rdown = GLFW.glfwGetMouseButton(win, 1) == 1;
        boolean shift = GLFW.glfwGetKey(win, 344) == 1;
        if (shift && !this.prevShift) {
            this.onClose();
            return;
        }
        this.prevShift = shift;
        boolean click = down && !this.prevDown;
        boolean rclick = rdown && !this.prevRight;
        this.prevDown = down;
        this.prevRight = rdown;
        this.mouseX = mx;
        this.mouseY = my;

        long now = System.nanoTime();
        float dt = Math.min(0.05f, (float) (now - this.last) / 1.0E9f);
        this.last = now;
        float f3 = 1.0f - (float) Math.exp(-dt * 16.0f);
        float fs = 1.0f - (float) Math.exp(-dt * 22.0f);
        float o = clamp01((float) (now - this.t0) / 2.4E8f);
        this.open = 1.0f - (1.0f - o) * (1.0f - o) * (1.0f - o);
        this.fade = 1.0f;
        this.hits.clear();
        this.clip = false;

        int sw = this.width;
        int sh = this.height;

        this.backdrop(g, sw, sh);

        for (HudModule m : HudManager.MODULES) {
            if (!m.enabled || hidden(m)) {
                continue;
            }
            m.draw(g, mc);
            boolean hover = in(mx, my, m.bx, m.by, m.bw, m.bh);
            if (m == this.dragging) {
                this.outline(g, m.bx, m.by, m.bw, m.bh, 0xFFFFFFFF);
            } else if (m == this.selected && this.page == 1) {
                this.outline(g, m.bx, m.by, m.bw, m.bh, ACCENT);
            } else if (hover) {
                this.outline(g, m.bx, m.by, m.bw, m.bh, 0x99FFFFFF);
            }
        }

        if (this.edit) {
            String done = "D\u00fczenlemeyi bitir";
            int bw = font.width(done) + 28;
            int bx = (sw - bw) / 2;
            boolean hv = in(mx, my, bx, 10, bw, 18);
            this.box(g, bx, 10, bw, 18, 5, hv ? CARD_HOVER : HEAD, ACCENT);
            this.textC(g, font, done, sw / 2, 15, TEXT);
            this.hit(bx, 10, bw, 18, () -> this.edit = false, null);
            this.textC(g, font, "G\u00f6stergeleri istedi\u011fin yere s\u00fcr\u00fckle", sw / 2, 34, MUTED);
            this.handleInput(mx, my, down, click, rclick, sw, sh);
            return;
        }

        int ww = Math.min(sw - 8, Math.max(380, sw * 72 / 100));
        int wh = Math.min(sh - 8, Math.max(236, sh * 78 / 100));
        int slide = (int) ((1.0f - this.open) * 12.0f);
        if (this.winDrag) {
            if (down) {
                this.ox = mx - this.winDx - (sw - ww) / 2;
                this.oy = my - this.winDy - (sh - wh) / 2;
            } else {
                this.winDrag = false;
            }
        }
        this.ox = Math.max(-(sw - ww) / 2, Math.min(this.ox, (sw - ww) / 2));
        this.oy = Math.max(-(sh - wh) / 2, Math.min(this.oy, (sh - wh) / 2));
        final int wx = (sw - ww) / 2 + this.ox;
        final int wy = (sh - wh) / 2 + this.oy + slide;

        for (int i = 4; i >= 1; i--) {
            this.rr(g, wx - i * 2, wy - i * 2 + 3, ww + i * 4, wh + i * 4, 8, alpha(0x000000, 0x0E + (4 - i) * 3));
        }
        this.box(g, wx, wy, ww, wh, 7, WIN, BORDER);
        this.hit(wx, wy, ww, wh, () -> { }, null);

        this.rr(g, wx + 1, wy + 1, ww - 2, HH, 6, HEAD);
        this.rect(g, wx + 1, wy + HH - 5, ww - 2, 6, HEAD);
        this.rect(g, wx + 1, wy + HH, ww - 2, 1, BORDER);
        this.hgrad(g, wx + 10, wy, ww - 20, 2, ACCENT3, ACCENT, ACCENT2);
        this.hit(wx, wy, ww, HH, () -> {
            this.winDrag = true;
            this.winDx = this.mouseX - wx + this.ox;
            this.winDy = this.mouseY - wy + this.oy + slide;
        }, null);

        int lx = wx + 12;
        if (this.page == 1) {
            String back = "< Geri";
            int bw = font.width(back) + 18;
            boolean hv = in(mx, my, lx - 2, wy + 9, bw, 20);
            this.box(g, lx - 2, wy + 9, bw, 20, 5, hv ? CARD_HOVER : CARD, hv ? ACCENT : BORDER);
            this.text(g, font, back, lx + 7, wy + 15, hv ? TEXT : MUTED);
            this.hit(lx - 2, wy + 9, bw, 20, this::goBack, null);
            lx += bw + 6;
        } else {
            this.rr(g, lx, wy + 10, 18, 18, 5, ACCENT);
            this.rr(g, lx + 2, wy + 12, 14, 14, 4, 0xFF171724);
            this.rr(g, lx + 5, wy + 15, 8, 8, 2, ACCENT2);
            lx += 26;
        }
        int tw = this.title(g, font, lx, wy + 9, 2.0f);
        if (this.page == 1) {
            this.text(g, font, ">", lx + tw + 8, wy + 14, MUTED);
            String nm = fit(font, this.selected.name, Math.max(40, ww - (lx - wx) - tw - 130));
            this.bold(g, font, nm, lx + tw + 20, wy + 14, ACCENT);
        }

        int closeX = wx + ww - 28;
        boolean cHv = in(mx, my, closeX, wy + 10, 18, 18);
        this.rr(g, closeX, wy + 10, 18, 18, 5, cHv ? DANGER : CARD);
        this.textC(g, font, "X", closeX + 9, wy + 15, TEXT);
        this.hit(closeX, wy + 10, 18, 18, this::onClose, null);

        if (this.page == 0) {
            int on = 0;
            int total = 0;
            for (HudModule m : HudManager.MODULES) {
                if (hidden(m)) {
                    continue;
                }
                total++;
                if (m.enabled) {
                    on++;
                }
            }
            String cnt = on + "/" + total + " a\u00e7\u0131k";
            int cwid = font.width(cnt) + 16;
            int cntX = closeX - 8 - cwid;
            this.rr(g, cntX, wy + 10, cwid, 18, 5, CARD);
            this.textC(g, font, cnt, cntX + cwid / 2, wy + 15, MUTED);

            String pos = "Konum d\u00fczenle";
            int pw = font.width(pos) + 18;
            int posX = cntX - 8 - pw;
            boolean pHv = in(mx, my, posX, wy + 10, pw, 18);
            this.box(g, posX, wy + 10, pw, 18, 5, pHv ? CARD_HOVER : CARD, pHv ? ACCENT : BORDER);
            this.textC(g, font, pos, posX + pw / 2, wy + 15, pHv ? TEXT : MUTED);
            this.hit(posX, wy + 10, pw, 18, () -> this.edit = true, null);
        }

        float pg = clamp01((float) (now - this.pageT) / 1.9E8f);
        this.fade = pg * pg * (3.0f - 2.0f * pg);
        int bodyX = wx + 14;
        int bodyW = ww - 28;
        if (this.page == 0) {
            this.drawList(g, font, mx, my, f3, fs, dt, win, bodyX, wy + HH + 10, bodyW, wy + wh - FOOT);
        } else {
            this.drawSettings(g, font, mc, mx, my, f3, fs, dt, win, bodyX, wy + HH + 12, bodyW, wy + wh - FOOT - 4);
        }
        this.fade = 1.0f;

        this.rect(g, wx + 1, wy + wh - FOOT, ww - 2, 1, BORDER);
        String hint = this.page == 0
            ? "Sol t\u0131k: a\u00e7/kapat   \u2022   Sa\u011f t\u0131k: ayarlar   \u2022   Tekerlek: kayd\u0131r"
            : "Sol \u00fcstteki Geri ile listeye d\u00f6n";
        String closeHint = "Sa\u011f Shift / ESC: kapat";
        if (font.width(hint) + font.width(closeHint) + 40 > ww) {
            hint = this.page == 0 ? "Sa\u011f t\u0131k: ayarlar" : "Geri: sol \u00fcst";
        }
        this.text(g, font, hint, wx + 14, wy + wh - FOOT + 6, MUTED);
        this.textR(g, font, closeHint, wx + ww - 14, wy + wh - FOOT + 6, MUTED);

        this.handleInput(mx, my, down, click, rclick, sw, sh);
    }

    private void goBack() {
        this.page = 0;
        this.pageT = System.nanoTime();
        this.sliding = null;
        HudManager.save();
    }

    private void openSettings(HudModule m) {
        this.selected = m;
        this.page = 1;
        this.setScroll = 0.0f;
        this.setScrollV = 0.0f;
        this.pageT = System.nanoTime();
    }

    // ------------------------------------------------------------ modul listesi
    private void keyScroll(long win, float dt, boolean list) {
        float d = 0.0f;
        if (GLFW.glfwGetKey(win, 265) == 1) {
            d -= dt * 420.0f;
        }
        if (GLFW.glfwGetKey(win, 264) == 1) {
            d += dt * 420.0f;
        }
        if (list) {
            this.listScroll += d;
        } else {
            this.setScroll += d;
        }
    }

    private void drawList(GuiGraphicsExtractor g, Font font, int mx, int my, float f3, float fs, float dt, long win,
                          int x, int y, int w, int bottom) {
        int tx = x;
        for (int i = 0; i < TABS.length; i++) {
            String label = TABS[i];
            String num = String.valueOf(this.count(i));
            int pw = font.width(label) + font.width(num) + 24;
            boolean sel = i == this.tab;
            boolean hv = in(mx, my, tx, y, pw, 20);
            this.box(g, tx, y, pw, 20, 6, sel ? ACCENT_DIM : (hv ? CARD_HOVER : CARD), sel ? ACCENT : BORDER);
            this.text(g, font, label, tx + 9, y + 6, sel || hv ? TEXT : MUTED);
            this.text(g, font, num, tx + 15 + font.width(label), y + 6, sel ? ACCENT2 : OFF);
            if (sel) {
                this.rect(g, tx + 8, y + 18, pw - 16, 1, ACCENT2);
            }
            final int idx = i;
            this.hit(tx, y, pw, 20, () -> {
                this.tab = idx;
                this.listScroll = 0.0f;
                this.listScrollV = 0.0f;
            }, null);
            tx += pw + 6;
        }

        int vy = y + 30;
        int vh = bottom - 6 - vy;
        List<HudModule> list = this.view();
        int cols = w >= 500 ? 3 : 2;
        int areaW = w - 8;
        int cw = (areaW - GAP * (cols - 1)) / cols;
        int rows = Math.max(1, (list.size() + cols - 1) / cols);
        int contentH = rows * (CARD_H + GAP) - GAP + 2;
        this.listMax = Math.max(0, contentH - vh);

        this.keyScroll(win, dt, true);
        this.listScroll = Math.max(0.0f, Math.min(this.listScroll, this.listMax));
        this.listScrollV += (this.listScroll - this.listScrollV) * fs;
        if (Math.abs(this.listScroll - this.listScrollV) < 0.05f) {
            this.listScrollV = this.listScroll;
        }
        int off = Math.round(this.listScrollV);

        this.clipOn(g, x - 2, vy, w + 4, vh);
        for (int i = 0; i < list.size(); i++) {
            HudModule m = list.get(i);
            int cx = x + i % cols * (cw + GAP);
            int cy = vy + i / cols * (CARD_H + GAP) - off;
            if (cy + CARD_H < vy || cy > vy + vh) {
                continue;
            }
            this.card(g, font, m, cx, cy, cw, mx, my, f3, vy, vh);
        }
        this.clipOff(g);

        if (list.isEmpty()) {
            this.textC(g, font, "Bu sekmede mod\u00fcl yok", x + w / 2, vy + 20, MUTED);
        }
        if (this.listMax > 0) {
            this.scrollbar(g, x + w - 3, vy, vh, contentH, this.listScrollV, this.listMax, 1);
        }
    }

    private void card(GuiGraphicsExtractor g, Font font, HudModule m, int x, int y, int w, int mx, int my, float f3, int vy, int vh) {
        float[] a = this.st(m);
        boolean hover = in(mx, my, x, y, w, CARD_H) && my >= vy && my < vy + vh;
        a[0] += ((m.enabled ? 1.0f : 0.0f) - a[0]) * f3;
        a[1] += ((hover ? 1.0f : 0.0f) - a[1]) * f3;
        int bg = mix(CARD, CARD_HOVER, a[1]);
        int border = mix(BORDER, ACCENT, Math.min(1.0f, a[0] * 0.75f + a[1] * 0.35f));
        this.box(g, x, y, w, CARD_H, 6, bg, border);
        if (a[0] > 0.02f) {
            this.rect(g, x + 8, y + 1, w - 16, 1, alpha(ACCENT2, (int) (140 * a[0])));
        }
        int ms = CARD_H - 14;
        int mx0 = x + 8;
        int my0 = y + 7;
        this.rr(g, mx0, my0, ms, ms, 6, mix(0xFF262638, ACCENT_DIM, a[0]));
        this.ring(g, mx0, my0, ms, ms, 6, mix(0xFF32324A, ACCENT, a[0]));
        String letter = m.name.isEmpty() ? "?" : m.name.substring(0, 1).toUpperCase();
        this.textC(g, font, letter, mx0 + ms / 2, my0 + (ms - 8) / 2, mix(MUTED, TEXT, a[0]));
        int tx = mx0 + ms + 9;
        int tw = w - (tx - x) - 38;
        this.text(g, font, fit(font, m.name, tw), tx, y + 9, mix(0xFFB8B8CC, TEXT, 0.35f + 0.65f * a[0]));
        this.text(g, font, fit(font, m.desc, tw), tx, y + 22, mix(OFF, MUTED, 0.4f + 0.6f * a[0]));
        this.hit(x, y, w, CARD_H, () -> m.enabled = !m.enabled, () -> this.openSettings(m));
        this.sw(g, x + w - 30, y + (CARD_H - 12) / 2, a[0], () -> m.enabled = !m.enabled);
    }

    private void sw(GuiGraphicsExtractor g, int x, int y, float t, Runnable toggle) {
        this.rr(g, x, y, 24, 12, 6, mix(OFF, ACCENT, t));
        int kx = x + 2 + Math.round(t * 12.0f);
        this.rr(g, kx, y + 2, 8, 8, 4, 0xFFFFFFFF);
        if (toggle != null) {
            this.hit(x - 1, y - 1, 26, 14, toggle, null);
        }
    }

    private void scrollbar(GuiGraphicsExtractor g, int x, int y, int h, int contentH, float scrollV, float max, int which) {
        int thumb = Math.max(18, h * h / Math.max(h, contentH));
        int ty = y + (int) ((h - thumb) * (max <= 0 ? 0.0f : scrollV / max));
        this.rr(g, x, y, 3, h, 1, alpha(0xFFFFFF, 0x12));
        this.rr(g, x, ty, 3, thumb, 1, this.sbDrag == which ? ACCENT2 : ACCENT);
        this.sbY = y;
        this.sbH = h;
        this.sbThumb = thumb;
        this.hit(x - 5, y, 12, h, () -> this.sbDrag = which, null);
    }

    // ------------------------------------------------------------ ayar sayfasi
    private void drawSettings(GuiGraphicsExtractor g, Font font, Minecraft mc, int mx, int my, float f3, float fs, float dt, long win,
                              int x, int y, int w, int bottom) {
        final HudModule m = this.selected;
        int h = bottom - y;
        float[] a = this.st(m);
        a[0] += ((m.enabled ? 1.0f : 0.0f) - a[0]) * f3;

        int lw = Math.max(130, Math.min(w * 36 / 100, 200));
        this.box(g, x, y, lw, h, 6, PANE, BORDER);
        this.bold(g, font, fit(font, m.name, lw - 22), x + 10, y + 10, TEXT);
        String stt = m.enabled ? "A\u00e7\u0131k" : "Kapal\u0131";
        int stw = font.width(stt) + 14;
        this.rr(g, x + 10, y + 24, stw, 13, 6, m.enabled ? ACCENT_DIM : 0xFF2A2A3C);
        this.textC(g, font, stt, x + 10 + stw / 2, y + 27, m.enabled ? TEXT : MUTED);
        List<String> desc = wrap(font, m.desc, lw - 20, 4);
        int dy = y + 44;
        for (String line : desc) {
            this.text(g, font, line, x + 10, dy, MUTED);
            dy += 10;
        }
        int resetY = y + h - 10 - 16;
        int posY = resetY - 13;
        int labelY = dy + 6;
        int pvY = labelY + 12;
        int pvH = posY - 6 - pvY;
        this.text(g, font, "\u00d6NF\u0130ZLEME", x + 10, labelY, OFF);
        if (pvH >= 22) {
            this.rr(g, x + 10, pvY, lw - 20, pvH, 5, 0xB00A0A12);
            this.ring(g, x + 10, pvY, lw - 20, pvH, 5, 0xFF24243A);
            this.clipOn(g, x + 11, pvY + 1, lw - 22, pvH - 2);
            try {
                int pw = m.width(font, mc);
                int ph = m.height(font, mc);
                int px = x + 16;
                int py = pvY + Math.max(2, (pvH - ph) / 2);
                if (m.boxed() && m.background) {
                    g.fill(px, py, px + pw, py + ph, m.bgColor());
                }
                m.drawBody(g, font, mc, px, py, pw, ph);
            } catch (Throwable t) {
                // onizleme cizilemezse sessizce gec
            }
            this.clipOff(g);
        }
        this.text(g, font, fit(font, "Konum  X " + m.x + "   Y " + m.y, lw - 20), x + 10, posY, MUTED);
        boolean rHv = in(mx, my, x + 10, resetY, lw - 20, 16);
        this.box(g, x + 10, resetY, lw - 20, 16, 5, rHv ? CARD_HOVER : CARD, rHv ? ACCENT : BORDER);
        this.textC(g, font, "Konumu s\u0131f\u0131rla", x + lw / 2, resetY + 4, rHv ? TEXT : MUTED);
        this.hit(x + 10, resetY, lw - 20, 16, m::resetPosition, null);

        int rx = x + lw + 10;
        int rw = w - lw - 10;
        int rowW = rw - (this.setMax > 0 ? 9 : 0);
        this.keyScroll(win, dt, false);
        this.setScroll = Math.max(0.0f, Math.min(this.setScroll, this.setMax));
        this.setScrollV += (this.setScroll - this.setScrollV) * fs;
        if (Math.abs(this.setScroll - this.setScrollV) < 0.05f) {
            this.setScrollV = this.setScroll;
        }
        int top = y - Math.round(this.setScrollV);
        int cy = top;
        final int RH = 28;
        final int RG = 6;
        this.clipOn(g, rx - 1, y, rw + 2, h);

        this.rowBox(g, rx, cy, rowW, RH);
        this.text(g, font, "Aktif", rx + 10, cy + 10, TEXT);
        this.sw(g, rx + rowW - 34, cy + 8, a[0], () -> m.enabled = !m.enabled);
        cy += RH + RG;

        this.rowBox(g, rx, cy, rowW, RH);
        this.text(g, font, "Renk", rx + 10, cy + 10, TEXT);
        int n = Palette.count();
        int sz = Math.max(8, Math.min(16, (rowW - 20 - font.width("Renk") - 18 - (n - 1) * 4) / n));
        int sx0 = rx + rowW - 10 - (n * sz + (n - 1) * 4);
        for (int i = 0; i < n; i++) {
            int sx = sx0 + i * (sz + 4);
            int sy = cy + (RH - sz) / 2;
            if (i == m.colorIndex) {
                this.rr(g, sx - 2, sy - 2, sz + 4, sz + 4, 4, 0xFFFFFFFF);
            }
            this.rr(g, sx, sy, sz, sz, 3, 0xFF000000 | Palette.rgb(i));
            final int idx = i;
            this.hit(sx - 2, sy - 2, sz + 4, sz + 4, () -> m.colorIndex = idx, null);
        }
        cy += RH + RG;

        this.rowBox(g, rx, cy, rowW, RH);
        this.text(g, font, "Arka plan", rx + 10, cy + 10, TEXT);
        this.sw(g, rx + rowW - 34, cy + 8, m.background ? 1.0f : 0.0f, () -> m.background = !m.background);
        cy += RH + RG;

        this.rowBox(g, rx, cy, rowW, RH);
        this.text(g, font, "Opakl\u0131k", rx + 10, cy + 10, TEXT);
        int pctW = font.width("100%");
        int trackW = Math.max(30, rowW - 20 - font.width("Opakl\u0131k") - pctW - 22);
        int trackX = rx + rowW - 10 - pctW - 8 - trackW;
        int trackY = cy + RH / 2 - 1;
        this.rr(g, trackX, trackY, trackW, 3, 1, OFF);
        int fill = trackW * m.bgAlpha / 100;
        this.rr(g, trackX, trackY, Math.max(1, fill), 3, 1, ACCENT);
        this.rr(g, trackX + fill - 3, trackY - 3, 7, 9, 3, 0xFFFFFFFF);
        this.textR(g, font, m.bgAlpha + "%", rx + rowW - 10, cy + 10, MUTED);
        this.slX = trackX;
        this.slW = trackW;
        this.hit(trackX - 4, cy, trackW + 8, RH, () -> {
            this.sliding = m;
            m.bgAlpha = Math.max(0, Math.min(100, Math.round((this.mouseX - this.slX) * 100.0f / Math.max(1, this.slW) / 5.0f) * 5));
        }, null);
        cy += RH + RG;

        this.rowBox(g, rx, cy, rowW, RH);
        this.text(g, font, "Yaz\u0131 g\u00f6lgesi", rx + 10, cy + 10, TEXT);
        this.sw(g, rx + rowW - 34, cy + 8, m.shadow ? 1.0f : 0.0f, () -> m.shadow = !m.shadow);
        cy += RH + RG;

        for (Map.Entry<String, String> e : m.flagLabels.entrySet()) {
            final String key = e.getKey();
            List<String> lines = wrap(font, e.getValue(), rowW - 20 - 34, 2);
            int rh = lines.size() > 1 ? 38 : RH;
            boolean on = m.flags.getOrDefault(key, false);
            this.rowBox(g, rx, cy, rowW, rh);
            int ty = cy + (rh - lines.size() * 10 + 2) / 2;
            for (String line : lines) {
                this.text(g, font, line, rx + 10, ty, TEXT);
                ty += 10;
            }
            this.sw(g, rx + rowW - 34, cy + (rh - 12) / 2, on ? 1.0f : 0.0f,
                () -> m.flags.put(key, !m.flags.getOrDefault(key, false)));
            cy += rh + RG;
        }
        this.clipOff(g);

        int contentH = cy - top - RG;
        this.setMax = Math.max(0, contentH - h + 2);
        if (this.setMax > 0) {
            this.scrollbar(g, x + w - 3, y, h, contentH, this.setScrollV, this.setMax, 2);
        }
    }

    private void rowBox(GuiGraphicsExtractor g, int x, int y, int w, int h) {
        this.box(g, x, y, w, h, 5, CARD, BORDER);
    }

    // ------------------------------------------------------------ girdi
    private void handleInput(int mx, int my, boolean down, boolean click, boolean rclick, int sw, int sh) {
        if (click || rclick) {
            Hit hit = null;
            for (int i = this.hits.size() - 1; i >= 0; i--) {
                if (this.hits.get(i).contains(mx, my)) {
                    hit = this.hits.get(i);
                    break;
                }
            }
            if (hit != null) {
                Runnable r = click ? hit.left() : hit.right();
                if (r != null) {
                    r.run();
                    HudManager.save();
                }
            } else if (click) {
                for (int i = HudManager.MODULES.size() - 1; i >= 0; i--) {
                    HudModule m = HudManager.MODULES.get(i);
                    if (!m.enabled || hidden(m) || !in(mx, my, m.bx, m.by, m.bw, m.bh)) {
                        continue;
                    }
                    this.dragging = m;
                    this.selected = m;
                    this.dragDx = mx - m.bx;
                    this.dragDy = my - m.by;
                    m.x = m.bx;
                    m.y = m.by;
                    break;
                }
            }
        }
        if (this.dragging != null) {
            if (down) {
                this.dragging.x = Math.max(0, Math.min(mx - this.dragDx, Math.max(0, sw - this.dragging.bw)));
                this.dragging.y = Math.max(0, Math.min(my - this.dragDy, Math.max(0, sh - this.dragging.bh)));
            } else {
                this.dragging = null;
                HudManager.save();
            }
        }
        if (this.sliding != null) {
            if (down) {
                int v = Math.round((mx - this.slX) * 100.0f / Math.max(1, this.slW) / 5.0f) * 5;
                this.sliding.bgAlpha = Math.max(0, Math.min(100, v));
            } else {
                this.sliding = null;
                HudManager.save();
            }
        }
        if (this.sbDrag != 0) {
            if (down) {
                float ratio = clamp01((float) (my - this.sbY - this.sbThumb / 2) / (float) Math.max(1, this.sbH - this.sbThumb));
                if (this.sbDrag == 1) {
                    this.listScroll = ratio * this.listMax;
                    this.listScrollV = this.listScroll;
                } else {
                    this.setScroll = ratio * this.setMax;
                    this.setScrollV = this.setScroll;
                }
            } else {
                this.sbDrag = 0;
            }
        }
    }

    private void outline(GuiGraphicsExtractor g, int x, int y, int w, int h, int color) {
        g.fill(x - 1, y - 1, x + w + 1, y, color);
        g.fill(x - 1, y + h, x + w + 1, y + h + 1, color);
        g.fill(x - 1, y, x, y + h, color);
        g.fill(x + w, y, x + w + 1, y + h, color);
    }

    private record Hit(int x, int y, int w, int h, Runnable left, Runnable right) {
        boolean contains(int px, int py) {
            return px >= this.x && px < this.x + this.w && py >= this.y && py < this.y + this.h;
        }
    }
}
