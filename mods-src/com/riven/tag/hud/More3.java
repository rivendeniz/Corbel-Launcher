package com.riven.tag.hud;

import java.lang.management.ManagementFactory;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import net.minecraft.class_310;

/** Corbel Tag 1.7: yeni göstergeler. Varsayılan olarak kapalı gelir; menüden açılır. */
public final class More3 {
    private More3() {}

    public static HudModule[] all() {
        return new HudModule[]{
            new JavaVer(), new Os(), new Cores(), new Threads(), new JvmUp(), new Heap(), new Alloc(),
            new NewYear(), new YearDay(), new BlockPos(), new Heading(), new FromOrigin()
        };
    }

    private static String mb(long b) { return (b / 1048576L) + " MB"; }

    static final class JavaVer extends HudModule {
        JavaVer() { super("javasurum", "Java Sürümü", "Oyunun çalıştığı Java sürümü ve dağıtımı", false, 4, 150); }
        @Override protected List<String> lines(class_310 mc) {
            return List.of("Java " + System.getProperty("java.version", "?") + " (" + System.getProperty("java.vendor", "?") + ")");
        }
    }
    static final class Os extends HudModule {
        Os() { super("isletim", "İşletim Sistemi", "İşletim sistemi adı ve mimarisi", false, 4, 164); }
        @Override protected List<String> lines(class_310 mc) {
            return List.of(System.getProperty("os.name", "?") + " " + System.getProperty("os.arch", ""));
        }
    }
    static final class Cores extends HudModule {
        Cores() { super("cekirdek", "CPU Çekirdeği", "Kullanılabilir işlemci çekirdeği sayısı", false, 4, 178); }
        @Override protected List<String> lines(class_310 mc) {
            return List.of("Çekirdek: " + Runtime.getRuntime().availableProcessors());
        }
    }
    static final class Threads extends HudModule {
        Threads() { super("isparcacigi", "İş Parçacığı", "Çalışan Java iş parçacığı sayısı", false, 4, 192); }
        @Override protected List<String> lines(class_310 mc) {
            return List.of("İş parçacığı: " + Thread.activeCount());
        }
    }
    static final class JvmUp extends HudModule {
        JvmUp() { super("jvmsure", "Oyun Açık Süresi", "Oyunun (Java'nın) açık kaldığı süre", false, 4, 206); }
        @Override protected List<String> lines(class_310 mc) {
            long s = ManagementFactory.getRuntimeMXBean().getUptime() / 1000;
            return List.of(String.format("Açık süre: %d:%02d:%02d", s / 3600, (s / 60) % 60, s % 60));
        }
    }
    static final class Heap extends HudModule {
        Heap() {
            super("heap", "Bellek Kullanımı", "Kullanılan bellek, üst sınır ve doluluk oranı", false, 4, 220);
            flag("bar", "Doluluk çubuğu göster", true);
        }
        @Override protected List<String> lines(class_310 mc) {
            Runtime r = Runtime.getRuntime();
            long used = r.totalMemory() - r.freeMemory(), max = r.maxMemory();
            int pct = (int) (used * 100 / Math.max(1, max));
            String bar = "";
            if (flag("bar")) {
                int f = pct / 10;
                bar = "  [" + "|".repeat(f) + ".".repeat(10 - f) + "]";
            }
            return List.of("Bellek: " + mb(used) + " / " + mb(max) + " (" + pct + "%)" + bar);
        }
    }
    static final class Alloc extends HudModule {
        Alloc() { super("ayrilanbellek", "Ayrılan Bellek", "Java'nın şu an işletim sisteminden ayırdığı bellek", false, 4, 234); }
        @Override protected List<String> lines(class_310 mc) {
            Runtime r = Runtime.getRuntime();
            return List.of("Ayrılan: " + mb(r.totalMemory()) + "  (boş " + mb(r.freeMemory()) + ")");
        }
    }
    static final class NewYear extends HudModule {
        NewYear() { super("yilbasi", "Yılbaşına Kalan", "Bir sonraki yılbaşına kaç gün kaldığını gösterir", false, 4, 248); }
        @Override protected List<String> lines(class_310 mc) {
            LocalDate t = LocalDate.now();
            long d = ChronoUnit.DAYS.between(t, LocalDate.of(t.getYear() + 1, 1, 1));
            return List.of("Yılbaşına: " + d + " gün");
        }
    }
    static final class YearDay extends HudModule {
        YearDay() { super("yilgunu", "Yılın Günü", "Yılın kaçıncı günündeyiz", false, 4, 262); }
        @Override protected List<String> lines(class_310 mc) {
            LocalDate t = LocalDate.now();
            return List.of("Yılın " + t.getDayOfYear() + ". günü (hafta " + ((t.getDayOfYear() - 1) / 7 + 1) + ")");
        }
    }
    static final class BlockPos extends HudModule {
        BlockPos() { super("blokkonum", "Blok Konumu", "Bulunduğun bloğun tam sayı koordinatı", false, 4, 276); }
        @Override protected List<String> lines(class_310 mc) {
            if (mc.field_1724 == null) return List.of("Blok: -");
            int x = (int) Math.floor(mc.field_1724.method_23317()), y = (int) Math.floor(mc.field_1724.method_23318()), z = (int) Math.floor(mc.field_1724.method_23321());
            return List.of("Blok: " + x + " " + y + " " + z);
        }
    }
    static final class Heading extends HudModule {
        Heading() { super("bakisacisi", "Bakış Açısı", "Yatay bakış açısı (yaw) derece olarak", false, 4, 290); }
        @Override protected List<String> lines(class_310 mc) {
            if (mc.field_1724 == null) return List.of("Yaw: -");
            float y = mc.field_1724.method_36454() % 360f;
            if (y > 180f) y -= 360f;
            if (y < -180f) y += 360f;
            return List.of("Yaw: " + Math.round(y) + "°");
        }
    }
    static final class FromOrigin extends HudModule {
        FromOrigin() { super("merkezuzak", "Merkeze Uzaklık", "Dünyanın merkezine (0, 0) yatay uzaklığın", false, 4, 304); }
        @Override protected List<String> lines(class_310 mc) {
            if (mc.field_1724 == null) return List.of("Merkez: -");
            double x = mc.field_1724.method_23317(), z = mc.field_1724.method_23321();
            return List.of("Merkeze: " + Math.round(Math.sqrt(x * x + z * z)) + " blok");
        }
    }
}
