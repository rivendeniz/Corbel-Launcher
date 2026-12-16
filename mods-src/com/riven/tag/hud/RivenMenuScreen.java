package com.riven.tag.hud;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import net.minecraft.class_2561;
import net.minecraft.class_310;
import net.minecraft.class_327;
import net.minecraft.class_332;
import net.minecraft.class_437;
import org.lwjgl.glfw.GLFW;

/** Corbel Tag mod menüsü (1.7): kaydırılabilir kart listesi + modül başına ayrı ayar sayfası. */
public final class RivenMenuScreen extends class_437 {
    private static final String[] TABS = {"Tümü", "Açık", "Performans", "Savaş", "Dünya"};
    private static final int[] DOT = {0xFFA5B4FC, 0xFF60A5FA, 0xFFF472B6, 0xFFFBBF24};

    // ---- durum ----
    private int tab;
    private HudModule sel;            // null = liste, değilse ayar sayfası
    private boolean edit;
    private float open;
    private long last = System.nanoTime();
    private float scroll, scrollT, listScroll, maxScroll, contentH;
    private final Map<HudModule, float[]> anim = new HashMap<>();
    private boolean first = true;
    private boolean pL, pR, pEsc, pShift;
    private boolean pressL, pressR, relL, downL;
    private int mx, my, sw = 427, sh = 240;
    private int clip0, clip1 = 100000;
    private class_327 font;
    private boolean sliding, sbDrag, closing;
    private HudModule dragging;
    private int dragDx, dragDy;
    private float sbOff;

    public RivenMenuScreen() {
        super(class_2561.method_43470("Corbel"));
    }

    @Override public boolean method_25421() { return false; }
    @Override public boolean method_25422() { return sel == null && !edit; }
    @Override public void method_25432() { try { HudManager.save(); } catch (Throwable ignored) { } }
    @Override public boolean method_25401(double x, double y, double h, double v) {
        scrollT -= (float) v * 44f;
        return true;
    }

    // ================= yardımcılar =================
    private static int ch(int c, int s) { return (c >>> s) & 255; }
    private static int mixC(int a, int b, float t) {
        t = Math.max(0, Math.min(1, t));
        int r = 0;
        for (int s = 0; s <= 24; s += 8) r |= (Math.round(ch(a, s) + (ch(b, s) - ch(a, s)) * t) & 255) << s;
        return r;
    }
    private static int accent(float t) {
        t = Math.max(0, Math.min(1, t));
        return t < .5f ? mixC(0xFF818CF8, 0xFFB794FA, t * 2) : mixC(0xFFB794FA, 0xFFF472B6, (t - .5f) * 2);
    }
    private static int alpha(int c, int a) { return (a << 24) | (c & 0xFFFFFF); }
    private static float ease(float cur, float tgt, float dt, float sp) {
        float d = tgt - cur;
        if (Math.abs(d) < .004f) return tgt;
        return cur + d * Math.min(1f, dt * sp);
    }

    private void fill(class_332 g, int x, int y, int w, int h, int c) {
        int y0 = Math.max(y, clip0), y1 = Math.min(y + h, clip1);
        if (y1 <= y0 || w <= 0) return;
        int a = Math.round((c >>> 24) * open);
        if (a <= 0) return;
        g.method_25294(x, y0, x + w, y1, (a << 24) | (c & 0xFFFFFF));
    }
    private void txt(class_332 g, String s, int x, int y, int c) {
        if (y < clip0 || y + 8 > clip1) return;
        int a = Math.round((c >>> 24) * open);
        if (a < 6) return;
        g.method_51433(font, s, x, y, (a << 24) | (c & 0xFFFFFF), false);
    }
    private void bold(class_332 g, String s, int x, int y, int c) { txt(g, s, x, y, c); txt(g, s, x + 1, y, c); }
    private int tw(String s) { return font.method_1727(s); }

    private static int inset(int r, int i) {
        double dy = r - i - .5;
        return (int) Math.round(r - Math.sqrt(Math.max(0, r * r - dy * dy)));
    }
    private void rr(class_332 g, int x, int y, int w, int h, int r, int c) {
        r = Math.max(0, Math.min(r, Math.min(w, h) / 2));
        for (int i = 0; i < r; i++) {
            int in = inset(r, i);
            fill(g, x + in, y + i, w - 2 * in, 1, c);
            fill(g, x + in, y + h - 1 - i, w - 2 * in, 1, c);
        }
        fill(g, x, y + r, w, h - 2 * r, c);
    }
    private void rrLine(class_332 g, int x, int y, int w, int h, int r, int c) {
        r = Math.max(0, Math.min(r, Math.min(w, h) / 2));
        if (r == 0) { fill(g, x, y, w, 1, c); fill(g, x, y + h - 1, w, 1, c); fill(g, x, y + 1, 1, h - 2, c); fill(g, x + w - 1, y + 1, 1, h - 2, c); return; }
        int prev = inset(r, 0);
        fill(g, x + prev, y, w - 2 * prev, 1, c);
        fill(g, x + prev, y + h - 1, w - 2 * prev, 1, c);
        for (int i = 1; i < r; i++) {
            int in = inset(r, i), run = Math.max(1, prev - in);
            fill(g, x + in, y + i, run, 1, c); fill(g, x + w - in - run, y + i, run, 1, c);
            fill(g, x + in, y + h - 1 - i, run, 1, c); fill(g, x + w - in - run, y + h - 1 - i, run, 1, c);
            prev = in;
        }
        fill(g, x, y + r, 1, h - 2 * r, c);
        fill(g, x + w - 1, y + r, 1, h - 2 * r, c);
    }
    private void gradH(class_332 g, int x, int y, int w, int h, int alphaA) {
        int step = 3;
        for (int i = 0; i < w; i += step) fill(g, x + i, y, Math.min(step, w - i), h, alpha(accent(i / (float) Math.max(1, w)), alphaA));
    }
    private boolean hov(int x, int y, int w, int h) {
        return mx >= x && mx < x + w && my >= Math.max(y, clip0) && my < Math.min(y + h, clip1);
    }
    private float[] st(HudModule m) {
        return anim.computeIfAbsent(m, k -> new float[]{k.enabled ? 1f : 0f, 0f});
    }
    private void save() { try { HudManager.save(); } catch (Throwable ignored) { } }

    private void sw(class_332 g, int x, int y, float t) {
        rr(g, x, y, 28, 14, 7, mixC(0xFF2B2F58, 0xFF8B7CF6, t));
        rr(g, x + 2 + Math.round(14 * t), y + 2, 10, 10, 5, 0xFFFFFFFF);
    }

    private static boolean hidden(HudModule m) { return "autoclicker".equals(m.id); }
    static int cat(HudModule m) {
        switch (m.id) {
            case "fps": case "framestats": case "ping": case "ram": case "server": case "fpsgrafik": case "sistem":
            case "fpsdusuk": case "karegrafik": case "bellekgrafik": case "gc": case "cpu": case "grafikayar":
            case "javasurum": case "isletim": case "cekirdek": case "isparcacigi": case "jvmsure": case "heap": case "ayrilanbellek":
                return 1;
            case "keystrokes": case "cps": case "clicks": case "armor": case "durability": case "vitals": case "esyaadedi":
            case "canuyari": case "aclikuyari": case "zirhuyari": case "zirhozet": case "hareket": case "savaspaneli":
                return 2;
            default: return 3;
        }
    }
    private List<HudModule> view() {
        List<HudModule> out = new ArrayList<>();
        for (HudModule m : HudManager.MODULES) {
            if (hidden(m)) continue;
            if (tab == 1 && !m.enabled) continue;
            if (tab >= 2 && cat(m) != tab - 1) continue;
            out.add(m);
        }
        return out;
    }
    private static String trim(class_327 f, String s, int max) {
        if (f.method_1727(s) <= max) return s;
        while (s.length() > 1 && f.method_1727(s + "..") > max) s = s.substring(0, s.length() - 1);
        return s + "..";
    }
    private static List<String> wrap(class_327 f, String s, int max) {
        List<String> out = new ArrayList<>();
        StringBuilder cur = new StringBuilder();
        for (String w : s.split(" ")) {
            String t = cur.length() == 0 ? w : cur + " " + w;
            if (f.method_1727(t) > max && cur.length() > 0) { out.add(cur.toString()); cur = new StringBuilder(w); }
            else cur = new StringBuilder(t);
        }
        if (cur.length() > 0) out.add(cur.toString());
        return out;
    }
    private void size() {
        try {
            int w = 0, h = 0;
            for (String n : new String[]{"field_22789", "width"}) {
                try { java.lang.reflect.Field f = class_437.class.getDeclaredField(n); f.setAccessible(true); w = f.getInt(this); break; } catch (Throwable ignored) { }
            }
            for (String n : new String[]{"field_22790", "height"}) {
                try { java.lang.reflect.Field f = class_437.class.getDeclaredField(n); f.setAccessible(true); h = f.getInt(this); break; } catch (Throwable ignored) { }
            }
            if (w > 100 && h > 100) { sw = w; sh = h; }
        } catch (Throwable ignored) { }
    }
    private void leave() { save(); method_25419(); }

    // ================= ana çizim =================
    @Override
    public void method_25394(class_332 g, int mxi, int myi, float delta) {
        class_310 mc = class_310.method_1551();
        font = mc.field_1772;
        mx = mxi; my = myi;
        long now = System.nanoTime();
        float dt = Math.min(.05f, (now - last) / 1e9f);
        last = now;
        open = Math.min(1f, open + dt * 6f);
        size();
        long hd = mc.method_22683().method_4490();
        boolean l = GLFW.glfwGetMouseButton(hd, 0) != 0, r = GLFW.glfwGetMouseButton(hd, 1) != 0;
        boolean esc = GLFW.glfwGetKey(hd, 256) != 0, shift = GLFW.glfwGetKey(hd, 344) != 0;
        if (first) { pL = l; pR = r; pEsc = esc; pShift = shift; first = false; }
        pressL = l && !pL; pressR = r && !pR; relL = !l && pL; downL = l;
        boolean escEdge = esc && !pEsc, shiftEdge = shift && !pShift;
        pL = l; pR = r; pEsc = esc; pShift = shift;
        if (shiftEdge) { leave(); return; }
        if (escEdge && !closing) {
            if (edit) { edit = false; save(); }
            else if (sel != null) back();
        }
        clip0 = 0; clip1 = 100000;
        if (edit) { drawEdit(g, dt); return; }

        // dim
        fill(g, 0, 0, sw, sh, 0x8C050719);

        int W = Math.min(sw - 16, Math.max(500, (int) (sw * .76f)));
        int H = Math.min(sh - 12, Math.max(290, (int) (sh * .86f)));
        int wx = (sw - W) / 2, wy = (sh - H) / 2 + Math.round((1 - open) * 10);
        int HEAD = 42, FOOT = 22, PAD = 14;
        // pencere
        rr(g, wx - 1, wy - 1, W + 2, H + 2, 11, 0x40000000);
        rr(g, wx, wy, W, H, 10, 0xE40E1030);
        rrLine(g, wx, wy, W, H, 10, 0x59A78BFA);
        // üst şerit
        rr(g, wx + 1, wy + 1, W - 2, 22, 9, 0xF0171B47);
        fill(g, wx + 1, wy + 12, W - 2, HEAD - 12, 0xF0171B47);
        gradH(g, wx + 1, wy + HEAD, W - 2, 1, 0xB0);
        fill(g, wx + 1, wy + H - FOOT, W - 2, 1, 0x1FFFFFFF);

        int listX = wx + PAD, listW = W - 2 * PAD - 8;
        if (sel == null) drawList(g, mc, dt, wx, wy, W, H, HEAD, FOOT, PAD, listX, listW);
        else drawSettings(g, mc, dt, wx, wy, W, H, HEAD, FOOT, PAD, listX, listW);

        // başlık + alt çubuk (her zaman üstte, kırpmasız)
        clip0 = 0; clip1 = 100000;
        drawHeader(g, mc, wx, wy, W, HEAD);
        String hint = sel == null
                ? "Sol tık: aç/kapat   •   Sağ tık: ayarlar   •   Tekerlek: kaydır"
                : "Geri düğmesi veya Esc: listeye dön    Sağ Shift: kapat";
        txt(g, trim(font, hint, W - 150), wx + PAD, wy + H - FOOT + 7, 0xFF8A90C0);
        String ver = "Corbel Tag 1.7";
        txt(g, ver, wx + W - PAD - tw(ver), wy + H - FOOT + 7, 0xFF6E75A8);
    }

    private void back() {
        if (sel == null) return;
        sel = null; scrollT = scroll = listScroll; sliding = false; save();
    }
    private void openSettings(HudModule m) {
        listScroll = scroll; sel = m; scroll = scrollT = 0; sliding = false;
    }

    private void drawHeader(class_332 g, class_310 mc, int wx, int wy, int W, int HEAD) {
        if (sel == null) {
            rr(g, wx + 12, wy + 10, 22, 22, 6, 0xFF6D5FEA);
            rr(g, wx + 13, wy + 11, 20, 10, 5, 0x30FFFFFF);
            bold(g, "C", wx + 12 + (22 - 7) / 2, wy + 10 + 7, 0xFFFFFFFF);
            String t = "Corbel";
            int x = wx + 42;
            for (int i = 0; i < t.length(); i++) {
                String c = String.valueOf(t.charAt(i));
                bold(g, c, x, wy + 10, accent(i / 5f));
                x += tw(c) + 1;
            }
            txt(g, "TAG  •  GÖSTERGELER", wx + 42, wy + 24, 0xFF8A90C0);
            // sağ taraf
            int on = 0, tot = 0;
            for (HudModule m : HudManager.MODULES) { if (hidden(m)) continue; tot++; if (m.enabled) on++; }
            String lab = "Konum düzenle";
            int bw = tw(lab) + 22, bx = wx + W - 12 - 22 - 8 - bw, by = wy + 10;
            boolean h = hov(bx, by, bw, 22);
            rr(g, bx, by, bw, 22, 7, h ? 0xFF5A4BD0 : 0xFF473BB0);
            rrLine(g, bx, by, bw, 22, 7, 0x66C4B5FD);
            txt(g, lab, bx + 11, by + 7, 0xFFFFFFFF);
            if (h && pressL) { edit = true; }
            String cnt = on + " / " + tot + " aktif";
            txt(g, cnt, bx - 12 - tw(cnt), wy + 17, 0xFFA5ABD8);
            closeBtn(g, wx + W - 12 - 22, wy + 10);
        } else {
            int bx = wx + 10, by = wy + 10, bw = 62;
            boolean h = hov(bx, by, bw, 22);
            rr(g, bx, by, bw, 22, 7, h ? 0xFF5A4BD0 : 0xFF3A3290);
            rrLine(g, bx, by, bw, 22, 7, 0x66C4B5FD);
            for (int i = 0; i < 5; i++) { fill(g, bx + 9 + i, by + 11 - i, 2, 1, 0xFFFFFFFF); fill(g, bx + 9 + i, by + 11 + i, 2, 1, 0xFFFFFFFF); }
            bold(g, "Geri", bx + 22, by + 7, 0xFFFFFFFF);
            if (h && pressL) back();
            txt(g, "Corbel", bx + bw + 14, wy + 17, 0xFF8A90C0);
            txt(g, "/", bx + bw + 14 + tw("Corbel") + 6, wy + 17, 0xFF565C93);
            bold(g, sel == null ? "" : sel.name, bx + bw + 14 + tw("Corbel") + 16, wy + 17, 0xFFFFFFFF);
            closeBtn(g, wx + W - 12 - 22, wy + 10);
        }
    }
    private void closeBtn(class_332 g, int x, int y) {
        boolean h = hov(x, y, 22, 22);
        rr(g, x, y, 22, 22, 7, h ? 0xFFB23A5C : 0x331F2350);
        rrLine(g, x, y, 22, 22, 7, h ? 0xAAFFB4C8 : 0x40FFFFFF);
        for (int i = 0; i < 8; i++) { fill(g, x + 7 + i, y + 7 + i, 1, 1, 0xFFFFFFFF); fill(g, x + 14 - i, y + 7 + i, 1, 1, 0xFFFFFFFF); }
        if (h && pressL) leave();
    }

    // ---------- kaydırma ortak ----------
    private void scrollTick(class_332 g, long hd, float dt, int tx, int ty, int th) {
        if (GLFW.glfwGetKey(hd, 265) != 0) scrollT -= 520 * dt;
        if (GLFW.glfwGetKey(hd, 264) != 0) scrollT += 520 * dt;
        if (GLFW.glfwGetKey(hd, 266) != 0) scrollT -= 900 * dt;
        if (GLFW.glfwGetKey(hd, 267) != 0) scrollT += 900 * dt;
        if (GLFW.glfwGetKey(hd, 268) != 0) scrollT = 0;
        if (GLFW.glfwGetKey(hd, 269) != 0) scrollT = maxScroll;
        // scrollbar
        clip0 = 0; clip1 = 100000;
        if (maxScroll > 1) {
            int thumb = Math.max(22, (int) (th * (th / (th + maxScroll))));
            int range = th - thumb;
            int tyy = ty + (int) (range * (scroll / maxScroll));
            boolean over = mx >= tx - 4 && mx < tx + 9 && my >= ty && my < ty + th;
            if (pressL && over) { sbDrag = true; sbOff = (my >= tyy && my < tyy + thumb) ? my - tyy : thumb / 2f; }
            if (!downL) sbDrag = false;
            if (sbDrag && range > 0) { scrollT = scroll = Math.max(0, Math.min(maxScroll, (my - ty - sbOff) / range * maxScroll)); }
            rr(g, tx, ty, 4, th, 2, 0x22FFFFFF);
            rr(g, tx, tyy, 4, thumb, 2, sbDrag || over ? 0xFFB794FA : 0xCC8B7CF6);
        } else sbDrag = false;
    }
    private void scrollClamp(float dt) {
        scrollT = Math.max(0, Math.min(maxScroll, scrollT));
        scroll = ease(scroll, scrollT, dt, 16f);
        if (scroll > maxScroll) scroll = maxScroll;
        if (scroll < 0) scroll = 0;
    }
    private void fade(class_332 g, int x, int y0, int y1, int w) {
        clip0 = 0; clip1 = 100000;
        for (int i = 0; i < 8; i++) {
            int a = Math.round(0xE4 * (1 - i / 8f));
            fill(g, x, y0 + i, w, 1, alpha(0x0E1030, a));
            fill(g, x, y1 - 1 - i, w, 1, alpha(0x0E1030, a));
        }
    }

    // ================= liste sayfası =================
    private void drawList(class_332 g, class_310 mc, float dt, int wx, int wy, int W, int H, int HEAD, int FOOT, int PAD, int lx, int lw) {
        long hd = mc.method_22683().method_4490();
        int ty = wy + HEAD + 9;
        // sekmeler
        int tx = lx;
        for (int i = 0; i < TABS.length; i++) {
            int bw = tw(TABS[i]) + 20;
            boolean h = hov(tx, ty, bw, 20), s = tab == i;
            if (s) { rr(g, tx, ty, bw, 20, 10, 0xFF5648C8); rrLine(g, tx, ty, bw, 20, 10, 0x99C4B5FD); }
            else { rr(g, tx, ty, bw, 20, 10, h ? 0x3DFFFFFF : 0x1AFFFFFF); }
            txt(g, TABS[i], tx + 10, ty + 6, s ? 0xFFFFFFFF : (h ? 0xFFE0E4FF : 0xFFA5ABD8));
            if (h && pressL && !s) { tab = i; scroll = scrollT = 0; }
            tx += bw + 6;
        }
        int ly = ty + 28, lh = wy + H - FOOT - 6 - ly;
        List<HudModule> mods = view();
        int gap = 8, minW = 190;
        int cols = Math.max(1, (lw + gap) / (minW + gap));
        int cw = (lw - (cols - 1) * gap) / cols, chh = 50;
        int rows = (mods.size() + cols - 1) / cols;
        contentH = rows * (chh + gap);
        maxScroll = Math.max(0, contentH - lh);
        scrollTick(g, hd, dt, lx + lw + 4, ly, lh);
        scrollClamp(dt);
        clip0 = ly; clip1 = ly + lh;
        if (mods.isEmpty()) {
            String e = tab == 1 ? "Henüz açık gösterge yok. Bir karta tıklayarak aç." : "Bu kategoride gösterge yok.";
            txt(g, e, lx + (lw - tw(e)) / 2, ly + 30, 0xFF8A90C0);
        }
        for (int i = 0; i < mods.size(); i++) {
            HudModule m = mods.get(i);
            int cx = lx + (i % cols) * (cw + gap), cy = ly + (i / cols) * (chh + gap) - Math.round(scroll);
            if (cy + chh < clip0 || cy > clip1) continue;
            float[] a = st(m);
            boolean h = hov(cx, cy, cw, chh) && !sbDrag;
            a[0] = ease(a[0], m.enabled ? 1 : 0, dt, 14f);
            a[1] = ease(a[1], h ? 1 : 0, dt, 18f);
            int base = mixC(0xCC171B42, 0xE6252A66, a[1]);
            base = mixC(base, 0xE62B2670, a[0] * .55f);
            rr(g, cx, cy, cw, chh, 8, base);
            rrLine(g, cx, cy, cw, chh, 8, mixC(mixC(0x30FFFFFF, 0x80A78BFA, a[0]), 0xBBC4B5FD, a[1]));
            if (a[0] > .02f) rr(g, cx + 5, cy + 11, 3, chh - 22, 1, alpha(accent((i % 7) / 6f), Math.round(255 * a[0])));
            int c = Math.max(1, Math.min(3, cat(m))) ;
            rr(g, cx + 15, cy + 11, 5, 5, 2, DOT[c]);
            int textW = cw - 16 - 28 - 14 - 6;
            bold(g, trim(font, m.name, textW - 8), cx + 24, cy + 9, 0xFFFFFFFF);
            txt(g, trim(font, m.desc, textW), cx + 15, cy + 27, mixC(0xFF8E94C6, 0xFFB5BAE6, a[1]));
            sw(g, cx + cw - 28 - 10, cy + 9, a[0]);
            if (cw >= 150) { String sub = "sağ tık: ayarlar"; if (h) txt(g, sub, cx + cw - 10 - tw(sub), cy + chh - 13, 0xFF9C8FF0); }
            if (h && pressL) { m.enabled = !m.enabled; save(); }
            else if (h && pressR) openSettings(m);
        }
        fade(g, lx, ly, ly + lh, lw);
    }

    // ================= ayar sayfası =================
    private int yy;
    private int sx, sW;
    private void section(class_332 g, String t) {
        txt(g, t, sx + 4, yy, 0xFF9C8FF0);
        yy += 15;
    }
    private boolean toggleRow(class_332 g, String label, boolean val, float dt, String key) {
        int h = 28;
        boolean hv = hov(sx, yy, sW, h) && !sliding;
        float[] a = anim.computeIfAbsent(sel, k -> new float[2]);
        rr(g, sx, yy, sW, h, 7, hv ? 0xE6232862 : 0xCC171B42);
        rrLine(g, sx, yy, sW, h, 7, hv ? 0x88C4B5FD : 0x26FFFFFF);
        txt(g, label, sx + 12, yy + 10, 0xFFE6E9FF);
        float t = tg(key, val ? 1 : 0, dt);
        sw(g, sx + sW - 28 - 12, yy + 7, t);
        boolean clicked = hv && pressL;
        yy += h + 6;
        return clicked;
    }
    private final Map<String, Float> tgs = new HashMap<>();
    private float tg(String key, float target, float dt) {
        String k = (sel == null ? "" : sel.id) + ":" + key;
        float cur = tgs.getOrDefault(k, target);
        cur = ease(cur, target, dt, 14f);
        tgs.put(k, cur);
        return cur;
    }

    private void drawSettings(class_332 g, class_310 mc, float dt, int wx, int wy, int W, int H, int HEAD, int FOOT, int PAD, int lx, int lw) {
        long hd = mc.method_22683().method_4490();
        HudModule m = sel;
        int ly = wy + HEAD + 9, lh = wy + H - FOOT - 6 - ly;
        scrollTick(g, hd, dt, lx + lw + 4, ly, lh);
        scrollClamp(dt);
        clip0 = ly; clip1 = ly + lh;
        sW = Math.min(lw, 560); sx = lx + (lw - sW) / 2;
        yy = ly - Math.round(scroll);
        int top = yy;

        // --- Genel kart ---
        List<String> desc = wrap(font, m.desc, sW - 28);
        int gh = 16 + 12 + desc.size() * 11 + 8;
        rr(g, sx, yy, sW, gh + 40, 8, 0xCC171B42);
        rrLine(g, sx, yy, sW, gh + 40, 8, 0x30FFFFFF);
        bold(g, m.name, sx + 14, yy + 12, 0xFFFFFFFF);
        int c = Math.max(1, Math.min(3, cat(m)));
        String cn = TABS[c + 1];
        txt(g, cn, sx + sW - 14 - tw(cn), yy + 12, DOT[c]);
        int dy = yy + 28;
        for (String s : desc) { txt(g, s, sx + 14, dy, 0xFFA5ABD8); dy += 11; }
        yy += gh + 8;
        // aktif satırı
        boolean hv = hov(sx + 8, yy, sW - 16, 24);
        rr(g, sx + 8, yy, sW - 16, 24, 6, hv ? 0xFF2B3074 : 0xFF20255E);
        txt(g, "Aktif", sx + 20, yy + 8, 0xFFFFFFFF);
        float t0 = tg("on", m.enabled ? 1 : 0, dt);
        sw(g, sx + sW - 28 - 20, yy + 5, t0);
        if (hv && pressL) { m.enabled = !m.enabled; save(); }
        yy += 24 + 16;

        // --- Önizleme ---
        section(g, "ÖNİZLEME");
        int pv = 54;
        rr(g, sx, yy, sW, pv, 8, 0xCC0A0C22);
        rrLine(g, sx, yy, sW, pv, 8, 0x30FFFFFF);
        List<String> ls;
        try { ls = m.lines(mc); } catch (Throwable e) { ls = List.of(m.name); }
        if (ls == null || ls.isEmpty()) ls = List.of(m.name);
        int lineW = 0;
        for (String s : ls) lineW = Math.max(lineW, tw(s));
        int boxW = lineW + 12, boxH = Math.min(3, ls.size()) * 10 + 8;
        int bx = sx + 14, by = yy + (pv - boxH) / 2;
        if (m.background) rr(g, bx, by, boxW, boxH, 3, (Math.max(0, Math.min(100, m.bgAlpha)) * 255 / 100 << 24) & 0xFF000000);
        int col = 0xFF000000 | (m.color() & 0xFFFFFF);
        for (int i = 0; i < Math.min(3, ls.size()); i++) {
            if (m.shadow) txt(g, ls.get(i), bx + 7, by + 5 + i * 10, 0xFF1A1A1A);
            txt(g, ls.get(i), bx + 6, by + 4 + i * 10, col);
        }
        yy += pv + 16;

        // --- Seçenekler (flag) ---
        if (!m.flags.isEmpty()) {
            section(g, "SEÇENEKLER");
            for (String k : new ArrayList<>(m.flags.keySet())) {
                String lab = m.flagLabels.getOrDefault(k, k);
                boolean v = Boolean.TRUE.equals(m.flags.get(k));
                if (toggleRow(g, lab, v, dt, "f_" + k)) { m.flags.put(k, !v); save(); }
            }
            yy += 10;
        }

        // --- Görünüm ---
        section(g, "GÖRÜNÜM");
        // renk
        int n = Palette.count();
        int sz = 20, sg = 6, perRow = Math.max(1, (sW - 28 + sg) / (sz + sg));
        int rowsC = (n + perRow - 1) / perRow;
        int ph = 28 + rowsC * (sz + sg);
        rr(g, sx, yy, sW, ph, 7, 0xCC171B42);
        rrLine(g, sx, yy, sW, ph, 7, 0x26FFFFFF);
        txt(g, "Renk  •  " + Palette.name(m.colorIndex), sx + 12, yy + 9, 0xFFE6E9FF);
        for (int i = 0; i < n; i++) {
            int px = sx + 14 + (i % perRow) * (sz + sg), py = yy + 24 + (i / perRow) * (sz + sg);
            boolean h = hov(px, py, sz, sz);
            if (m.colorIndex == i) rrLine(g, px - 2, py - 2, sz + 4, sz + 4, 7, 0xFFFFFFFF);
            rr(g, px, py, sz, sz, 5, 0xFF000000 | (Palette.rgb(i) & 0xFFFFFF));
            if (h) rrLine(g, px, py, sz, sz, 5, 0xAAFFFFFF);
            if (h && pressL) { m.colorIndex = i; save(); }
        }
        yy += ph + 6;
        if (toggleRow(g, "Arka plan", m.background, dt, "bg")) { m.background = !m.background; save(); }
        // opaklık
        {
            int h = 30;
            rr(g, sx, yy, sW, h, 7, 0xCC171B42);
            rrLine(g, sx, yy, sW, h, 7, 0x26FFFFFF);
            txt(g, "Arka plan opaklığı", sx + 12, yy + 11, m.background ? 0xFFE6E9FF : 0xFF6E75A8);
            int trW = Math.min(150, sW - 190), trX = sx + sW - 12 - 40 - trW, trY = yy + 13;
            String pct = Math.max(0, Math.min(100, m.bgAlpha)) + "%";
            txt(g, pct, sx + sW - 12 - tw(pct), yy + 11, 0xFFB5BAE6);
            boolean over = mx >= trX - 4 && mx < trX + trW + 4 && hov(trX - 4, yy, trW + 8, h);
            if (pressL && over) sliding = true;
            if (!downL) { if (sliding) save(); sliding = false; }
            if (sliding) m.bgAlpha = Math.max(0, Math.min(100, Math.round((mx - trX) * 100f / trW)));
            rr(g, trX, trY, trW, 4, 2, 0x33FFFFFF);
            int fw = Math.round(trW * Math.max(0, Math.min(100, m.bgAlpha)) / 100f);
            if (fw > 0) { for (int i = 0; i < fw; i += 3) fill(g, trX + i, trY, Math.min(3, fw - i), 4, accent(i / (float) trW)); }
            rr(g, trX + fw - 4, trY - 3, 9, 10, 4, 0xFFFFFFFF);
            yy += h + 6;
        }
        if (toggleRow(g, "Yazı gölgesi", m.shadow, dt, "sh")) { m.shadow = !m.shadow; save(); }
        yy += 10;

        // --- Konum ---
        section(g, "KONUM");
        {
            int h = 34;
            rr(g, sx, yy, sW, h, 7, 0xCC171B42);
            rrLine(g, sx, yy, sW, h, 7, 0x26FFFFFF);
            txt(g, "X  " + m.x + "     Y  " + m.y, sx + 12, yy + 13, 0xFFE6E9FF);
            String b1 = "Sıfırla", b2 = "Ekranda taşı";
            int w2 = tw(b2) + 20, w1 = tw(b1) + 20;
            int x2 = sx + sW - 10 - w2, x1 = x2 - 8 - w1;
            boolean h1 = hov(x1, yy + 6, w1, 22), h2 = hov(x2, yy + 6, w2, 22);
            rr(g, x1, yy + 6, w1, 22, 7, h1 ? 0xFF3C4290 : 0xFF2A2F70);
            rrLine(g, x1, yy + 6, w1, 22, 7, 0x44FFFFFF);
            txt(g, b1, x1 + 10, yy + 13, 0xFFFFFFFF);
            rr(g, x2, yy + 6, w2, 22, 7, h2 ? 0xFF5A4BD0 : 0xFF473BB0);
            rrLine(g, x2, yy + 6, w2, 22, 7, 0x66C4B5FD);
            txt(g, b2, x2 + 10, yy + 13, 0xFFFFFFFF);
            if (h1 && pressL) { m.resetPosition(); save(); }
            if (h2 && pressL) { edit = true; if (!m.enabled) { m.enabled = true; } }
            yy += h + 6;
        }
        yy += 6;
        contentH = yy - top + Math.round(scroll) - 0;
        maxScroll = Math.max(0, (yy + Math.round(scroll) - ly) - lh);
        fade(g, lx, ly, ly + lh, lw);
    }

    // ================= konum düzenleme =================
    private void drawEdit(class_332 g, float dt) {
        class_310 mc = class_310.method_1551();
        fill(g, 0, 0, sw, sh, 0x3A050719);
        // izgara ipucu: kenarlıklar
        HudModule hover = null;
        for (int i = HudManager.MODULES.size() - 1; i >= 0; i--) {
            HudModule m = HudManager.MODULES.get(i);
            if (!m.enabled || m.bw < 4 || m.bh < 4) continue;
            if (mx >= m.bx - 2 && mx < m.bx + m.bw + 2 && my >= m.by - 2 && my < m.by + m.bh + 2) { hover = m; break; }
        }
        if (dragging == null && pressL && hover != null && !hov((sw - 250) / 2, 6, 250, 26)) { dragging = hover; dragDx = mx - dragging.x; dragDy = my - dragging.y; }
        if (dragging != null) {
            if (downL) {
                dragging.x = Math.max(0, Math.min(Math.max(0, sw - Math.max(8, dragging.bw)), mx - dragDx));
                dragging.y = Math.max(0, Math.min(Math.max(0, sh - Math.max(8, dragging.bh)), my - dragDy));
            } else { dragging = null; save(); }
        }
        for (HudModule m : HudManager.MODULES) {
            if (!m.enabled || m.bw < 4 || m.bh < 4) continue;
            boolean act = m == dragging || (dragging == null && m == hover);
            rrLine(g, m.bx - 2, m.by - 2, m.bw + 4, m.bh + 4, 3, act ? 0xFFC4B5FD : 0x889A8CF0);
            if (act) rr(g, m.bx - 2, m.by - 2, m.bw + 4, m.bh + 4, 3, 0x22A78BFA);
            if (act) { txt(g, m.name, m.bx, Math.max(2, m.by - 13), 0xFFFFFFFF); }
        }
        int bw = 250, bx = (sw - bw) / 2, by = 6;
        rr(g, bx, by, bw, 26, 8, 0xEE0E1030);
        rrLine(g, bx, by, bw, 26, 8, 0x80A78BFA);
        txt(g, "Göstergeleri sürükleyerek taşı", bx + 10, by + 9, 0xFFE6E9FF);
        String d = "Bitti";
        int dw = tw(d) + 18, dx = bx + bw - dw - 5;
        boolean h = hov(dx, by + 4, dw, 18);
        rr(g, dx, by + 4, dw, 18, 6, h ? 0xFF5A4BD0 : 0xFF473BB0);
        txt(g, d, dx + 9, by + 9, 0xFFFFFFFF);
        if (h && pressL && dragging == null) { edit = false; save(); }
    }
}
