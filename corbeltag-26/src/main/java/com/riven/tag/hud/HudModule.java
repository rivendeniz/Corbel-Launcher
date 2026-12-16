/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  net.minecraft.client.Minecraft
 *  net.minecraft.client.gui.Font
 *  net.minecraft.client.gui.GuiGraphicsExtractor
 */
package com.riven.tag.hud;

import com.riven.tag.hud.Palette;
import java.util.LinkedHashMap;
import java.util.List;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.Font;
import net.minecraft.client.gui.GuiGraphicsExtractor;

public abstract class HudModule {
    public final String id;
    public final String name;
    public final String desc;
    public final int defX;
    public final int defY;
    public final boolean defEnabled;
    public boolean enabled;
    public int x;
    public int y;
    public int colorIndex = 0;
    public boolean background = true;
    public int bgAlpha = 40;
    public boolean shadow = true;
    public final LinkedHashMap<String, Boolean> flags = new LinkedHashMap();
    public final LinkedHashMap<String, String> flagLabels = new LinkedHashMap();
    public int bx;
    public int by;
    public int bw = 10;
    public int bh = 10;

    protected HudModule(String id, String name, String desc, boolean enabled, int x, int y) {
        this.id = id;
        this.name = name;
        this.desc = desc;
        this.defEnabled = enabled;
        this.defX = x;
        this.defY = y;
        this.enabled = enabled;
        this.x = x;
        this.y = y;
    }

    protected void flag(String key, String label, boolean def) {
        this.flags.put(key, def);
        this.flagLabels.put(key, label);
    }

    protected boolean flag(String key) {
        return this.flags.getOrDefault(key, false);
    }

    public void resetPosition() {
        this.x = this.defX;
        this.y = this.defY;
    }

    public int color() {
        return 0xFF000000 | Palette.rgb(this.colorIndex);
    }

    public int bgColor() {
        return this.bgAlpha * 255 / 100 << 24;
    }

    protected List<String> lines(Minecraft mc) {
        return List.of();
    }

    protected boolean boxed() {
        return true;
    }

    public int width(Font font, Minecraft mc) {
        int w = 0;
        for (String s : this.lines(mc)) {
            w = Math.max(w, font.width(s));
        }
        return w + 8;
    }

    public int height(Font font, Minecraft mc) {
        return this.lines(mc).size() * 10 + 4;
    }

    protected void drawBody(GuiGraphicsExtractor ctx, Font font, Minecraft mc, int dx, int dy, int w, int h) {
        int ty = dy + 3;
        for (String s : this.lines(mc)) {
            this.text(ctx, font, s, dx + 4, ty, this.color());
            ty += 10;
        }
    }

    protected void text(GuiGraphicsExtractor ctx, Font font, String s, int tx, int ty, int argb) {
        if (this.shadow) {
            ctx.text(font, s, tx, ty, argb);
        } else {
            ctx.text(font, s, tx, ty, argb, false);
        }
    }

    private int fails;

    public final void draw(GuiGraphicsExtractor ctx, Minecraft mc) {
        if (this.fails >= 5) {
            return;
        }
        try {
            this.drawUnsafe(ctx, mc);
        } catch (Throwable t) {
            ++this.fails;
        }
    }

    private void drawUnsafe(GuiGraphicsExtractor ctx, Minecraft mc) {
        Font font = mc.font;
        int w = this.width(font, mc);
        int h = this.height(font, mc);
        int sw = mc.getWindow().getGuiScaledWidth();
        int sh = mc.getWindow().getGuiScaledHeight();
        int dx = Math.max(0, Math.min(this.x, Math.max(0, sw - w)));
        int dy = Math.max(0, Math.min(this.y, Math.max(0, sh - h)));
        this.bx = dx;
        this.by = dy;
        this.bw = w;
        this.bh = h;
        if (this.boxed() && this.background) {
            ctx.fill(dx, dy, dx + w, dy + h, this.bgColor());
        }
        this.drawBody(ctx, font, mc, dx, dy, w, h);
    }
}

