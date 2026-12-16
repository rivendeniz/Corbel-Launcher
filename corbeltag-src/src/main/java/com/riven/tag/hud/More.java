/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  net.minecraft.class_310
 *  net.minecraft.class_327
 *  net.minecraft.class_332
 */
package com.riven.tag.hud;

import com.riven.tag.hud.HudManager;
import com.riven.tag.hud.HudModule;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import net.minecraft.class_310;
import net.minecraft.class_327;
import net.minecraft.class_332;

public final class More {
    private static final String[] MONTHS = new String[]{"Ocak", "\u015eubat", "Mart", "Nisan", "May\u0131s", "Haziran", "Temmuz", "A\u011fustos", "Eyl\u00fcl", "Ekim", "Kas\u0131m", "Aral\u0131k"};
    private static final String[] DAYS = new String[]{"Pazartesi", "Sal\u0131", "\u00c7ar\u015famba", "Per\u015fembe", "Cuma", "Cumartesi", "Pazar"};
    private static final String[] MOON = new String[]{"Dolunay", "Azalan \u015fi\u015fkin ay", "Son d\u00f6rd\u00fcn", "Azalan hilal", "Yeni ay", "B\u00fcy\u00fcyen hilal", "\u0130lk d\u00f6rd\u00fcn", "B\u00fcy\u00fcyen \u015fi\u015fkin ay"};

    private More() {
    }

    public static HudModule[] all() {
        return new HudModule[]{new DateMod(), new Altitude(), new NetherCoords(), new ChunkPos(), new Odometer(), new DayCounter(), new MoonPhase(), new DayNight(), new ItemCount(), new FpsGraph(), new SysInfo(), new SpeedKmh()};
    }

    public static final class DateMod
    extends HudModule {
        public DateMod() {
            super("tarih", "Tarih", "Bug\u00fcn\u00fcn tarihi (g\u00fcn ad\u0131yla)", false, 300, 6);
            this.flag("dayname", "G\u00fcn ad\u0131n\u0131 g\u00f6ster", true);
        }

        @Override
        protected List<String> lines(class_310 class_3102) {
            LocalDate localDate = LocalDate.now();
            String string = localDate.getDayOfMonth() + " " + MONTHS[localDate.getMonthValue() - 1] + " " + localDate.getYear();
            if (this.flag("dayname")) {
                string = string + " " + DAYS[localDate.getDayOfWeek().getValue() - 1];
            }
            return List.of(string);
        }
    }

    public static final class Altitude
    extends HudModule {
        public Altitude() {
            super("yukseklik", "Y\u00fckseklik", "Bulundu\u011fun y\u00fckseklik (Y) ve deniz seviyesine g\u00f6re fark\u0131", false, 300, 22);
            this.flag("sea", "Deniz seviyesine g\u00f6re g\u00f6ster", true);
        }

        @Override
        protected List<String> lines(class_310 class_3102) {
            if (class_3102.field_1724 == null) {
                return List.of("Y\u00fckseklik: -");
            }
            int n = (int)Math.floor(class_3102.field_1724.method_23318());
            String string = "Y\u00fckseklik: " + n;
            if (this.flag("sea")) {
                int n2 = n - 63;
                string = string + "  (" + (n2 >= 0 ? "+" : "") + n2 + ")";
            }
            return List.of(string);
        }
    }

    public static final class NetherCoords
    extends HudModule {
        public NetherCoords() {
            super("nether", "Nether Koordinat\u0131", "Bulundu\u011fun yerin Nether'daki kar\u015f\u0131l\u0131\u011f\u0131 (X/8, Z/8)", false, 300, 38);
        }

        @Override
        protected List<String> lines(class_310 class_3102) {
            if (class_3102.field_1724 == null) {
                return List.of("Nether: -");
            }
            long l = Math.round(class_3102.field_1724.method_23317() / 8.0);
            long l2 = Math.round(class_3102.field_1724.method_23321() / 8.0);
            return List.of("Nether: X " + l + "  Z " + l2);
        }
    }

    public static final class ChunkPos
    extends HudModule {
        public ChunkPos() {
            super("chunk", "Chunk Konumu", "Bulundu\u011fun chunk ve chunk i\u00e7indeki blok", false, 300, 54);
            this.flag("inner", "Chunk i\u00e7i blok konumu", false);
        }

        @Override
        protected List<String> lines(class_310 class_3102) {
            if (class_3102.field_1724 == null) {
                return List.of("Chunk: -");
            }
            int n = (int)Math.floor(class_3102.field_1724.method_23317());
            int n2 = (int)Math.floor(class_3102.field_1724.method_23321());
            String string = "Chunk: " + Math.floorDiv(n, 16) + ", " + Math.floorDiv(n2, 16);
            if (this.flag("inner")) {
                string = string + "  (" + Math.floorMod(n, 16) + ", " + Math.floorMod(n2, 16) + ")";
            }
            return List.of(string);
        }
    }

    public static final class Odometer
    extends HudModule {
        private static double lx = Double.NaN;
        private static double lz = Double.NaN;
        private static double total;

        public Odometer() {
            super("mesafe", "Mesafe Sayac\u0131", "Oyun boyunca y\u00fcr\u00fcd\u00fc\u011f\u00fcn/ko\u015ftu\u011fun toplam mesafe", false, 300, 70);
            this.flag("km", "Kilometre olarak g\u00f6ster", false);
        }

        @Override
        protected List<String> lines(class_310 class_3102) {
            double d;
            if (class_3102.field_1724 == null) {
                lx = Double.NaN;
                return List.of("Mesafe: -");
            }
            double d2 = class_3102.field_1724.method_23317();
            double d3 = class_3102.field_1724.method_23321();
            if (!Double.isNaN(lx) && (d = Math.hypot(d2 - lx, d3 - lz)) < 20.0) {
                total += d;
            }
            lx = d2;
            lz = d3;
            if (this.flag("km")) {
                return List.of(String.format(Locale.ROOT, "Mesafe: %.2f km", total / 1000.0));
            }
            return List.of("Mesafe: " + Math.round(total) + " blok");
        }
    }

    public static final class DayCounter
    extends HudModule {
        public DayCounter() {
            super("gunsayac", "G\u00fcn Sayac\u0131", "D\u00fcnyan\u0131n ka\u00e7\u0131nc\u0131 g\u00fcn\u00fcndesin", false, 300, 86);
        }

        @Override
        protected List<String> lines(class_310 class_3102) {
            if (class_3102.field_1687 == null) {
                return List.of("G\u00fcn: -");
            }
            return List.of("G\u00fcn: " + (class_3102.field_1687.method_8532() / 24000L + 1L));
        }
    }

    public static final class MoonPhase
    extends HudModule {
        public MoonPhase() {
            super("ayfazi", "Ay Faz\u0131", "G\u00f6ky\u00fcz\u00fcndeki ay\u0131n o anki evresi", false, 300, 102);
        }

        @Override
        protected List<String> lines(class_310 class_3102) {
            if (class_3102.field_1687 == null) {
                return List.of("Ay: -");
            }
            int n = (int)Math.floorMod(class_3102.field_1687.method_8532() / 24000L, 8L);
            return List.of("Ay: " + MOON[n]);
        }
    }

    public static final class DayNight
    extends HudModule {
        public DayNight() {
            super("gecegunduz", "Gece / G\u00fcnd\u00fcz", "G\u00fcnd\u00fcz m\u00fc gece mi ve de\u011fi\u015fmesine ne kadar kald\u0131", false, 300, 118);
            this.flag("bed", "Yatabilme durumunu g\u00f6ster", true);
        }

        private static String mmss(long l) {
            long l2 = Math.max(0L, l / 20L);
            return l2 / 60L + ":" + String.format(Locale.ROOT, "%02d", l2 % 60L);
        }

        @Override
        protected List<String> lines(class_310 class_3102) {
            if (class_3102.field_1687 == null) {
                return List.of("G\u00fcnd\u00fcz/Gece: -");
            }
            long l = Math.floorMod(class_3102.field_1687.method_8532(), 24000L);
            ArrayList<String> arrayList = new ArrayList<String>();
            if (l < 12542L) {
                arrayList.add("G\u00fcnd\u00fcz  (gece i\u00e7in " + DayNight.mmss(12542L - l) + ")");
            } else if (l < 23460L) {
                arrayList.add("Gece  (sabaha " + DayNight.mmss(23460L - l) + ")");
            } else {
                arrayList.add("\u015eafak  (g\u00fcnd\u00fcze " + DayNight.mmss(24000L - l) + ")");
            }
            if (this.flag("bed")) {
                arrayList.add(l >= 12542L && l < 23460L ? "Yata\u011fa yatabilirsin" : "Yata\u011fa yatamazs\u0131n");
            }
            return arrayList;
        }
    }

    public static final class ItemCount
    extends HudModule {
        public ItemCount() {
            super("esyaadedi", "E\u015fya Adedi", "Elindeki e\u015fyan\u0131n ka\u00e7 tane oldu\u011fu", false, 300, 134);
        }

        @Override
        protected List<String> lines(class_310 class_3102) {
            if (class_3102.field_1724 == null || class_3102.field_1724.method_6047().method_7960()) {
                return List.of("Elde: bo\u015f");
            }
            return List.of("Elde: x" + class_3102.field_1724.method_6047().method_7947());
        }
    }

    public static final class FpsGraph
    extends HudModule {
        private static final int N = 48;
        private final int[] samples = new int[48];
        private long lastNs;

        public FpsGraph() {
            super("fpsgrafik", "FPS Grafi\u011fi", "Son saniyelerin FPS de\u011ferini \u00e7ubuk grafik olarak g\u00f6sterir", false, 300, 190);
        }

        @Override
        public int width(class_327 class_3272, class_310 class_3102) {
            return 104;
        }

        @Override
        public int height(class_327 class_3272, class_310 class_3102) {
            return 38;
        }

        @Override
        protected void drawBody(class_332 class_3322, class_327 class_3272, class_310 class_3102, int n, int n2, int n3, int n4) {
            long l = System.nanoTime();
            if (l - this.lastNs > 250000000L) {
                this.lastNs = l;
                System.arraycopy(this.samples, 1, this.samples, 0, 47);
                this.samples[47] = HudManager.fps();
            }
            this.text(class_3322, class_3272, "FPS: " + HudManager.fps(), n + 4, n2 + 3, this.color());
            int n5 = 60;
            for (int n6 : this.samples) {
                n5 = Math.max(n5, n6);
            }
            int n7 = n2 + 14;
            int n8 = n2 + n4 - 3;
            int n9 = n8 - n7;
            for (int n6 = 0; n6 < 48; ++n6) {
                int n10 = this.samples[n6];
                if (n10 <= 0) continue;
                int n11 = Math.max(1, Math.min(n9, n10 * n9 / n5));
                int n12 = n10 >= 60 ? -11141291 : (n10 >= 30 ? -171 : -43691);
                int n13 = n + 4 + n6 * 2;
                class_3322.method_25294(n13, n8 - n11, n13 + 2, n8, n12);
            }
        }
    }

    public static final class SysInfo
    extends HudModule {
        public SysInfo() {
            super("sistem", "Sistem Bilgisi", "\u0130\u015flemci \u00e7ekirde\u011fi say\u0131s\u0131 ve Java s\u00fcr\u00fcm\u00fc", false, 300, 150);
            this.flag("java", "Java s\u00fcr\u00fcm\u00fcn\u00fc g\u00f6ster", true);
        }

        @Override
        protected List<String> lines(class_310 class_3102) {
            ArrayList<String> arrayList = new ArrayList<String>();
            arrayList.add("\u00c7ekirdek: " + Runtime.getRuntime().availableProcessors());
            if (this.flag("java")) {
                arrayList.add("Java: " + System.getProperty("java.version", "?"));
            }
            return arrayList;
        }
    }

    public static final class SpeedKmh
    extends HudModule {
        public SpeedKmh() {
            super("hizkmh", "H\u0131z (km/sa)", "Yatay h\u0131z\u0131n kilometre/saat cinsinden", false, 300, 174);
        }

        @Override
        protected List<String> lines(class_310 class_3102) {
            return List.of(String.format(Locale.ROOT, "H\u0131z: %.1f km/sa", HudManager.speed() * 3.6));
        }
    }
}

