package com.riven.tag.hud;

import java.lang.management.ManagementFactory;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.Duration;
import java.time.temporal.IsoFields;
import java.util.List;
import java.util.Locale;
import net.minecraft.class_310;
import net.minecraft.class_327;
import net.minecraft.class_332;

/**
 * Corbel Tag - ek moduller (v1.7).
 * Sadece zaten kullanilan API'leri ve saf Java'yi kullanir.
 */
public final class More3 {
    private static final String[] TIPS = new String[]{
        "Sa\u011f Shift ile Corbel men\u00fcs\u00fcn\u00fc a\u00e7",
        "Bir mod\u00fcle sa\u011f t\u0131klay\u0131nca ayarlar\u0131 a\u00e7\u0131l\u0131r",
        "Konum d\u00fczenle ile g\u00f6stergeleri s\u00fcr\u00fckle",
        "Fullbright geceleri g\u00f6rmeni sa\u011flar",
        "C tu\u015fu ile yak\u0131nla\u015ft\u0131rabilirsin",
        "FPS d\u00fc\u015f\u00fckse Performans sekmesine bak"
    };

    private More3() {
    }

    public static HudModule[] all() {
        return new HudModule[]{
            new Watermark(), new NewYear(), new Clock12(), new Coords1(), new Look(),
            new FpsRecord(), new CpsRecord(), new SpeedRecord(), new JvmUptime(),
            new HeapInfo(), new OsInfo(), new ThreadInfo(), new WeekInfo(), new Tip()
        };
    }

    public static final class Watermark extends HudModule {
        // Corbel logosu: blok karakterler icerisinden olusturulmus "C" simgesi.
        private static final String[] CORBEL_LOGO = new String[]{
            "  CCCCC  ",
            " CC   CC ",
            "C       C",
            "C       C",
            "C       C",
            "C       C",
            "C       C",
            " CC   CC ",
            "  CCCCC  "
        };

        public Watermark() {
            super("filigran", "Corbel Filigran\u0131", "Ekranda k\u00fc\u00e7\u00fck bir Corbel logosu ve yaz\u0131s\u0131 g\u00f6sterir", false, 460, 6);
            this.flag("sub", "Alt sat\u0131rda 'Corbel Launcher' yaz", true);
        }

        @Override
        protected List<String> lines(class_310 mc) {
            return this.flag("sub") ? List.of("Corbel", "Corbel Launcher") : List.of("Corbel");
        }

        @Override
        public int height(class_327 font, class_310 mc) {
            return Math.max(this.lines(mc).size() * 10, CORBEL_LOGO.length * 9) + 4;
        }

        @Override
        protected void drawBody(class_332 ctx, class_327 font, class_310 mc, int dx, int dy, int w, int h) {
            int col = this.color();
            int t = dy + 3;
            for (String row : CORBEL_LOGO) {
                this.text(ctx, font, row, dx + 4, t, col);
                t += 9;
            }
            t = dy + 3;
            int tx = dx + 4 + 44;
            for (String s : this.lines(mc)) {
                this.text(ctx, font, s, tx, t, col);
                t += 10;
            }
        }
    }

    public static final class NewYear extends HudModule {
        public NewYear() {
            super("yeniyil", "Yeni Y\u0131l Say\u0131m\u0131", "Yeni y\u0131la ka\u00e7 g\u00fcn, saat ve dakika kald\u0131\u011f\u0131n\u0131 g\u00f6sterir", false, 460, 22);
            this.flag("secs", "Saniyeyi de g\u00f6ster", false);
        }

        @Override
        protected List<String> lines(class_310 mc) {
            LocalDateTime now = LocalDateTime.now();
            LocalDateTime next = LocalDateTime.of(now.getYear() + 1, 1, 1, 0, 0);
            Duration d = Duration.between(now, next);
            long days = d.toDays();
            long h = d.toHours() % 24;
            long m = d.toMinutes() % 60;
            String s = days + " g\u00fcn " + h + " sa " + m + " dk";
            if (this.flag("secs")) {
                s = s + " " + (d.getSeconds() % 60) + " sn";
            }
            return List.of("Yeni y\u0131la: " + s);
        }
    }

    public static final class Clock12 extends HudModule {
        public Clock12() {
            super("saat12", "Saat (12 saatlik)", "Ger\u00e7ek saati \u00d6\u00d6/\u00d6S bi\u00e7iminde g\u00f6sterir", false, 460, 38);
            this.flag("secs", "Saniyeyi g\u00f6ster", true);
        }

        @Override
        protected List<String> lines(class_310 mc) {
            LocalTime t = LocalTime.now();
            int h = t.getHour() % 12 == 0 ? 12 : t.getHour() % 12;
            String ap = t.getHour() < 12 ? "\u00d6\u00d6" : "\u00d6S";
            String s = String.format(Locale.ROOT, "%d:%02d", h, t.getMinute());
            if (this.flag("secs")) {
                s = s + String.format(Locale.ROOT, ":%02d", t.getSecond());
            }
            return List.of(s + " " + ap);
        }
    }

    public static final class Coords1 extends HudModule {
        public Coords1() {
            super("xyztek", "Koordinat (tek sat\u0131r)", "X Y Z de\u011ferlerini tek sat\u0131rda g\u00f6sterir", false, 460, 54);
        }

        @Override
        protected List<String> lines(class_310 mc) {
            if (mc.field_1724 == null) {
                return List.of("XYZ: -");
            }
            return List.of("XYZ: " + (int) Math.floor(mc.field_1724.method_23317()) + " "
                + (int) Math.floor(mc.field_1724.method_23318()) + " "
                + (int) Math.floor(mc.field_1724.method_23321()));
        }
    }

    public static final class Look extends HudModule {
        public Look() {
            super("bakis", "Bak\u0131\u015f A\u00e7\u0131s\u0131", "Yatay (yaw) ve dikey (pitch) bak\u0131\u015f derecesi", false, 460, 70);
        }

        @Override
        protected List<String> lines(class_310 mc) {
            if (mc.field_1724 == null) {
                return List.of("Bak\u0131\u015f: -");
            }
            float yaw = (mc.field_1724.method_36454() % 360.0f + 360.0f) % 360.0f;
            float pitch = 0.0f;
            try {
                pitch = mc.field_1724.method_36455();
            } catch (Throwable t) {
                // eski/yeni s\u00fcr\u00fcmde yoksa 0 g\u00f6ster
            }
            return List.of(String.format(Locale.ROOT, "Yaw %.1f  Pitch %.1f", yaw, pitch));
        }
    }

    public static final class FpsRecord extends HudModule {
        private int min = Integer.MAX_VALUE;
        private int max = 0;

        public FpsRecord() {
            super("fpsrekor", "FPS Rekoru", "Oturumdaki en d\u00fc\u015f\u00fck ve en y\u00fcksek FPS", false, 460, 86);
        }

        @Override
        protected List<String> lines(class_310 mc) {
            int f = HudManager.fps();
            if (f > 0) {
                this.min = Math.min(this.min, f);
                this.max = Math.max(this.max, f);
            }
            return List.of("FPS en d\u00fc\u015f\u00fck/y\u00fcksek: " + (this.min == Integer.MAX_VALUE ? 0 : this.min) + " / " + this.max);
        }
    }

    public static final class CpsRecord extends HudModule {
        private int max = 0;

        public CpsRecord() {
            super("cpsrekor", "CPS Rekoru", "Oturumdaki en y\u00fcksek sol t\u0131k h\u0131z\u0131n", false, 460, 102);
        }

        @Override
        protected List<String> lines(class_310 mc) {
            this.max = Math.max(this.max, HudManager.leftCps());
            return List.of("En y\u00fcksek CPS: " + this.max);
        }
    }

    public static final class SpeedRecord extends HudModule {
        private double max = 0.0;

        public SpeedRecord() {
            super("hizrekor", "H\u0131z Rekoru", "Oturumdaki en y\u00fcksek yatay h\u0131z (blok/sn)", false, 460, 118);
        }

        @Override
        protected List<String> lines(class_310 mc) {
            this.max = Math.max(this.max, HudManager.speed());
            return List.of(String.format(Locale.ROOT, "En y\u00fcksek h\u0131z: %.2f b/sn", this.max));
        }
    }

    public static final class JvmUptime extends HudModule {
        public JvmUptime() {
            super("jvmsure", "Oyun A\u00e7\u0131k Kalma", "Oyunun (Java) ne kadar s\u00fcredir a\u00e7\u0131k oldu\u011funu g\u00f6sterir", false, 460, 134);
        }

        @Override
        protected List<String> lines(class_310 mc) {
            long s = ManagementFactory.getRuntimeMXBean().getUptime() / 1000L;
            return List.of(String.format(Locale.ROOT, "A\u00e7\u0131k: %d:%02d:%02d", s / 3600, s / 60 % 60, s % 60));
        }
    }

    public static final class HeapInfo extends HudModule {
        public HeapInfo() {
            super("bellektahsis", "Bellek Tahsisi", "Java'n\u0131n ay\u0131rd\u0131\u011f\u0131 ve izin verilen en y\u00fcksek bellek", false, 460, 150);
        }

        @Override
        protected List<String> lines(class_310 mc) {
            Runtime r = Runtime.getRuntime();
            long total = r.totalMemory() >> 20;
            long max = r.maxMemory() >> 20;
            return List.of("Ayr\u0131lan: " + total + " MB / " + max + " MB");
        }
    }

    public static final class OsInfo extends HudModule {
        public OsInfo() {
            super("isletim", "\u0130\u015fletim Sistemi", "\u0130\u015fletim sistemi ad\u0131 ve mimarisi", false, 460, 166);
        }

        @Override
        protected List<String> lines(class_310 mc) {
            return List.of(System.getProperty("os.name", "?") + " " + System.getProperty("os.arch", ""));
        }
    }

    public static final class ThreadInfo extends HudModule {
        public ThreadInfo() {
            super("thread", "\u0130\u015f Par\u00e7ac\u0131\u011f\u0131 Say\u0131s\u0131", "Oyunun \u00e7al\u0131\u015ft\u0131rd\u0131\u011f\u0131 i\u015f par\u00e7ac\u0131\u011f\u0131 say\u0131s\u0131", false, 460, 182);
        }

        @Override
        protected List<String> lines(class_310 mc) {
            return List.of("Par\u00e7ac\u0131k: " + Thread.activeCount());
        }
    }

    public static final class WeekInfo extends HudModule {
        public WeekInfo() {
            super("haftasi", "Hafta ve G\u00fcn No", "Y\u0131l\u0131n ka\u00e7\u0131nc\u0131 haftas\u0131 ve g\u00fcn\u00fc oldu\u011funu g\u00f6sterir", false, 460, 198);
        }

        @Override
        protected List<String> lines(class_310 mc) {
            LocalDate d = LocalDate.now();
            return List.of("Hafta " + d.get(IsoFields.WEEK_OF_WEEK_BASED_YEAR) + "  \u2022  G\u00fcn " + d.getDayOfYear());
        }
    }

    public static final class Tip extends HudModule {
        public Tip() {
            super("ipucu", "Corbel \u0130pucu", "Birka\u00e7 saniyede bir de\u011fi\u015fen k\u00fc\u00e7\u00fck ipu\u00e7lar\u0131", false, 460, 214);
        }

        @Override
        protected List<String> lines(class_310 mc) {
            int i = (int) ((System.currentTimeMillis() / 8000L) % TIPS.length);
            return List.of("\u0130pucu: " + TIPS[i]);
        }
    }
}
