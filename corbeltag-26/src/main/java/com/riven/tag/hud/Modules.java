/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  net.minecraft.world.entity.EquipmentSlot
 *  net.minecraft.world.item.ItemStack
 *  net.minecraft.client.Minecraft
 *  net.minecraft.client.gui.Font
 *  net.minecraft.client.gui.GuiGraphicsExtractor
 *  net.minecraft.client.multiplayer.PlayerInfo
 *  net.minecraft.client.multiplayer.ServerData
 */
package com.riven.tag.hud;

import com.riven.tag.hud.HudManager;
import com.riven.tag.hud.HudModule;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import net.minecraft.world.entity.EquipmentSlot;
import net.minecraft.world.item.ItemStack;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.Font;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.multiplayer.PlayerInfo;
import net.minecraft.client.multiplayer.ServerData;

public final class Modules {
    private Modules() {
    }

    public static final class Armor
    extends HudModule {
        private static final EquipmentSlot[] SLOTS = new EquipmentSlot[]{EquipmentSlot.HEAD, EquipmentSlot.CHEST, EquipmentSlot.LEGS, EquipmentSlot.FEET, EquipmentSlot.MAINHAND};

        public Armor() {
            super("armor", "Z\u0131rh Durumu", "Z\u0131rh ve eldeki e\u015fyan\u0131n dayan\u0131kl\u0131l\u0131\u011f\u0131", false, 6, 268);
            this.flag("percent", "Y\u00fczde olarak g\u00f6ster", false);
            this.flag("hand", "Eldeki e\u015fyay\u0131 da g\u00f6ster", true);
        }

        private List<ItemStack> stacks(Minecraft mc) {
            ArrayList<ItemStack> out = new ArrayList<ItemStack>();
            if (mc.player == null) {
                return out;
            }
            for (EquipmentSlot slot : SLOTS) {
                ItemStack stack;
                if (slot == EquipmentSlot.MAINHAND && !this.flag("hand") || (stack = mc.player.getItemBySlot(slot)) == null || stack.isEmpty()) continue;
                out.add(stack);
            }
            return out;
        }

        private String label(ItemStack stack) {
            if (stack.isDamageableItem()) {
                int max = stack.getMaxDamage();
                int left = max - stack.getDamageValue();
                return this.flag("percent") ? left * 100 / Math.max(1, max) + "%" : left + "/" + max;
            }
            return stack.getCount() > 1 ? "x" + stack.getCount() : "";
        }

        @Override
        public int width(Font font, Minecraft mc) {
            List<ItemStack> list = this.stacks(mc);
            if (list.isEmpty()) {
                return font.width("Z\u0131rh yok") + 8;
            }
            int w = 0;
            for (ItemStack s : list) {
                w = Math.max(w, font.width(this.label(s)));
            }
            return 24 + w + 4;
        }

        @Override
        public int height(Font font, Minecraft mc) {
            List<ItemStack> list = this.stacks(mc);
            return list.isEmpty() ? 14 : list.size() * 18 + 2;
        }

        @Override
        protected void drawBody(GuiGraphicsExtractor ctx, Font font, Minecraft mc, int dx, int dy, int w, int h) {
            List<ItemStack> list = this.stacks(mc);
            if (list.isEmpty()) {
                this.text(ctx, font, "Z\u0131rh yok", dx + 4, dy + 3, this.color());
                return;
            }
            int ty = dy + 2;
            for (ItemStack s : list) {
                ctx.item(s, dx + 4, ty);
                this.text(ctx, font, this.label(s), dx + 4 + 16 + 4, ty + 4, this.color());
                ty += 18;
            }
        }
    }

    public static final class WorldTime
    extends HudModule {
        public WorldTime() {
            super("worldtime", "Oyun Saati", "Minecraft i\u00e7indeki saat", false, 6, 252);
        }

        @Override
        protected List<String> lines(Minecraft mc) {
            if (mc.level == null) {
                return List.of("Oyun saati: -");
            }
            long ticks = Math.floorMod(mc.level.getOverworldClockTime(), 24000L);
            long hour = (ticks / 1000L + 6L) % 24L;
            long minute = ticks % 1000L * 60L / 1000L;
            return List.of(String.format(Locale.ROOT, "Oyun saati: %02d:%02d", hour, minute));
        }
    }

    public static final class Server
    extends HudModule {
        public Server() {
            super("server", "Sunucu Adresi", "Ba\u011fl\u0131 oldu\u011fun sunucunun adresi", false, 6, 236);
        }

        @Override
        protected List<String> lines(Minecraft mc) {
            ServerData info = mc.getCurrentServer();
            return List.of(info != null ? "Sunucu: " + info.ip : "Tek ki\u015filik d\u00fcnya");
        }
    }

    public static final class Ram
    extends HudModule {
        public Ram() {
            super("ram", "RAM Kullan\u0131m\u0131", "Oyunun kulland\u0131\u011f\u0131 bellek", false, 6, 220);
        }

        @Override
        protected List<String> lines(Minecraft mc) {
            Runtime rt = Runtime.getRuntime();
            long used = (rt.totalMemory() - rt.freeMemory()) / 0x100000L;
            long max = rt.maxMemory() / 0x100000L;
            return List.of("RAM: " + used + " / " + max + " MB");
        }
    }

    public static final class Session
    extends HudModule {
        public Session() {
            super("session", "Oturum S\u00fcresi", "Oyunda ge\u00e7irdi\u011fin s\u00fcre", false, 6, 204);
        }

        @Override
        protected List<String> lines(Minecraft mc) {
            long s = HudManager.sessionSeconds();
            return List.of(String.format(Locale.ROOT, "Oturum: %02d:%02d:%02d", s / 3600L, s / 60L % 60L, s % 60L));
        }
    }

    public static final class Clock
    extends HudModule {
        public Clock() {
            super("clock", "Saat", "Bilgisayar\u0131n ger\u00e7ek saati", false, 6, 188);
            this.flag("h24", "24 saat bi\u00e7imi", true);
            this.flag("seconds", "Saniyeyi g\u00f6ster", false);
        }

        @Override
        protected List<String> lines(Minecraft mc) {
            String pattern = (this.flag("h24") ? "HH:mm" : "hh:mm") + (this.flag("seconds") ? ":ss" : "") + (this.flag("h24") ? "" : " a");
            return List.of("Saat: " + LocalTime.now().format(DateTimeFormatter.ofPattern(pattern, Locale.ENGLISH)));
        }
    }

    public static final class Speed
    extends HudModule {
        public Speed() {
            super("speed", "H\u0131z", "Yatay h\u0131z\u0131n (blok/sn)", false, 6, 172);
        }

        @Override
        protected List<String> lines(Minecraft mc) {
            return List.of(String.format(Locale.ROOT, "H\u0131z: %.1f b/sn", HudManager.speed()));
        }
    }

    public static final class Coords
    extends HudModule {
        public Coords() {
            super("coords", "Koordinatlar", "X Y Z ve bakt\u0131\u011f\u0131n y\u00f6n", false, 6, 142);
            this.flag("direction", "Y\u00f6n\u00fc g\u00f6ster", true);
            this.flag("whole", "Tam say\u0131 g\u00f6ster", false);
        }

        @Override
        protected List<String> lines(Minecraft mc) {
            ArrayList<String> out = new ArrayList<String>();
            if (mc.player == null) {
                out.add("X: - Y: - Z: -");
                return out;
            }
            String fmt = this.flag("whole") ? "X: %.0f  Y: %.0f  Z: %.0f" : "X: %.1f  Y: %.1f  Z: %.1f";
            out.add(String.format(Locale.ROOT, fmt, mc.player.getX(), mc.player.getY(), mc.player.getZ()));
            if (this.flag("direction")) {
                out.add("Y\u00f6n: " + Coords.direction(mc.player.getDirection().getSerializedName()));
            }
            return out;
        }

        private static String direction(String name) {
            return switch (name) {
                case "north" -> "Kuzey (-Z)";
                case "south" -> "G\u00fcney (+Z)";
                case "east" -> "Do\u011fu (+X)";
                case "west" -> "Bat\u0131 (-X)";
                default -> name;
            };
        }
    }

    public static final class Cps
    extends HudModule {
        public Cps() {
            super("cps", "CPS Sayac\u0131", "Saniyedeki t\u0131k say\u0131s\u0131", false, 6, 124);
            this.flag("right", "Sa\u011f t\u0131k\u0131 da g\u00f6ster", true);
        }

        @Override
        protected List<String> lines(Minecraft mc) {
            return List.of(this.flag("right") ? "CPS: " + HudManager.leftCps() + " | " + HudManager.rightCps() : "CPS: " + HudManager.leftCps());
        }
    }

    public static final class Keystrokes
    extends HudModule {
        private static final int KEY = 22;
        private static final int GAP = 2;

        public Keystrokes() {
            super("keystrokes", "Tu\u015f G\u00f6stergesi", "W A S D, bo\u015fluk ve fare tu\u015flar\u0131", true, 6, 28);
            this.flag("mouse", "Fare tu\u015flar\u0131n\u0131 g\u00f6ster", true);
            this.flag("cps", "Fare tu\u015flar\u0131nda CPS", true);
            this.flag("space", "Bo\u015fluk tu\u015funu g\u00f6ster", true);
            this.background = true;
            this.bgAlpha = 50;
        }

        @Override
        protected boolean boxed() {
            return false;
        }

        @Override
        public int width(Font font, Minecraft mc) {
            return 70;
        }

        @Override
        public int height(Font font, Minecraft mc) {
            int h = 46;
            if (this.flag("mouse")) {
                h += 26;
            }
            if (this.flag("space")) {
                h += 18;
            }
            return h;
        }

        @Override
        protected void drawBody(GuiGraphicsExtractor ctx, Font font, Minecraft mc, int dx, int dy, int w, int h) {
            int step = 24;
            this.key(ctx, font, "W", mc.options.keyUp.isDown(), dx + step, dy, 22, 22);
            this.key(ctx, font, "A", mc.options.keyLeft.isDown(), dx, dy + step, 22, 22);
            this.key(ctx, font, "S", mc.options.keyDown.isDown(), dx + step, dy + step, 22, 22);
            this.key(ctx, font, "D", mc.options.keyRight.isDown(), dx + 2 * step, dy + step, 22, 22);
            int row = dy + 2 * step;
            if (this.flag("mouse")) {
                int half = (w - 2) / 2;
                this.mouse(ctx, font, "LMB", mc.options.keyAttack.isDown(), HudManager.leftCps(), dx, row, half, 24);
                this.mouse(ctx, font, "RMB", mc.options.keyUse.isDown(), HudManager.rightCps(), dx + half + 2, row, w - half - 2, 24);
                row += 26;
            }
            if (this.flag("space")) {
                this.key(ctx, font, "SPACE", mc.options.keyJump.isDown(), dx, row, w, 16);
            }
        }

        private int offColor() {
            return this.background ? this.bgColor() : 0;
        }

        private void key(GuiGraphicsExtractor ctx, Font font, String label, boolean on, int kx, int ky, int kw, int kh) {
            ctx.fill(kx, ky, kx + kw, ky + kh, on ? -1325400065 : this.offColor());
            this.text(ctx, font, label, kx + (kw - font.width(label)) / 2, ky + (kh - 8) / 2, on ? -16777216 : this.color());
        }

        private void mouse(GuiGraphicsExtractor ctx, Font font, String label, boolean on, int cps, int kx, int ky, int kw, int kh) {
            ctx.fill(kx, ky, kx + kw, ky + kh, on ? -1325400065 : this.offColor());
            int c = on ? -16777216 : this.color();
            boolean showCps = this.flag("cps");
            int labelY = showCps ? ky + 3 : ky + (kh - 8) / 2;
            this.text(ctx, font, label, kx + (kw - font.width(label)) / 2, labelY, c);
            if (showCps) {
                String s = cps + " CPS";
                this.text(ctx, font, s, kx + (kw - font.width(s)) / 2, ky + 13, c);
            }
        }
    }

    public static final class Ping
    extends HudModule {
        public Ping() {
            super("ping", "Ping", "Sunucu gecikmesi (ms)", false, 60, 6);
        }

        @Override
        protected List<String> lines(Minecraft mc) {
            Object value = "-";
            try {
                PlayerInfo entry;
                if (mc.getConnection() != null && mc.player != null && (entry = mc.getConnection().getPlayerInfo(mc.player.getUUID())) != null && entry.getLatency() > 0) {
                    value = entry.getLatency() + " ms";
                }
            }
            catch (RuntimeException runtimeException) {
                // empty catch block
            }
            return List.of("Ping: " + (String)value);
        }
    }

    public static final class Fps
    extends HudModule {
        public Fps() {
            super("fps", "FPS", "Saniyedeki kare say\u0131s\u0131", true, 6, 6);
        }

        @Override
        protected List<String> lines(Minecraft mc) {
            return List.of("FPS: " + HudManager.fps());
        }
    }
}

