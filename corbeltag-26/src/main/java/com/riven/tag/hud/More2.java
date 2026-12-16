/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  net.minecraft.world.entity.EquipmentSlot
 *  net.minecraft.world.item.ItemStack
 *  net.minecraft.client.KeyMapping
 *  net.minecraft.client.Minecraft
 *  net.minecraft.client.Options
 *  net.minecraft.client.gui.Font
 *  net.minecraft.client.gui.GuiGraphicsExtractor
 *  net.minecraft.client.multiplayer.PlayerInfo
 *  org.lwjgl.glfw.GLFW
 */
package com.riven.tag.hud;

import com.riven.tag.hud.HudManager;
import com.riven.tag.hud.HudModule;
import com.riven.tag.hud.RivenMenuScreen;
import com.sun.management.OperatingSystemMXBean;
import java.lang.management.GarbageCollectorMXBean;
import java.lang.management.ManagementFactory;
import java.lang.reflect.Field;
import java.lang.reflect.Modifier;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import net.minecraft.world.entity.EquipmentSlot;
import net.minecraft.world.item.ItemStack;
import net.minecraft.client.KeyMapping;
import net.minecraft.client.Minecraft;
import net.minecraft.client.Options;
import net.minecraft.client.gui.Font;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.multiplayer.PlayerInfo;

public final class More2 {
    private static final Map<String, Object> OPT = new HashMap<String, Object>();
    private static final int FN = 1500;
    private static final long[] FT = new long[1500];
    private static int fHead;
    private static int fCount;
    private static long fLast;
    private static final EquipmentSlot[] ARMOR_SLOTS;
    private static final String[] ARMOR_NAMES;

    private More2() {
    }

    public static HudModule[] all() {
        return new HudModule[]{new Fullbright(), new Zoom(), new LowHealth(), new LowFood(), new ArmorWarn(), new ArmorSummary(), new MoveState(), new CombatBar(), new Low1(), new FrameGraph(), new MemGraph(), new GcInfo(), new CpuLoad(), new GfxInfo()};
    }

    private static boolean menuOpen(Minecraft class_3102) {
        return com.riven.tag.Compat.screen(class_3102) instanceof RivenMenuScreen;
    }

    private static String textOf(Object object) {
        try {
            for (Field field : object.getClass().getDeclaredFields()) {
                if (Modifier.isStatic(field.getModifiers()) || !field.getType().getName().equals("net.minecraft.network.chat.Component")) continue;
                field.setAccessible(true);
                Object object2 = field.get(object);
                return object2 == null ? "" : object2.toString();
            }
        }
        catch (Throwable throwable) {
            // empty catch block
        }
        return "";
    }

    private static Object option(Minecraft class_3102, String string) {
        try {
            Object object = OPT.get(string);
            if (object != null) {
                return object;
            }
            Options ReplaceBlockFeature = class_3102.options;
            if (ReplaceBlockFeature == null) {
                return null;
            }
            Object object2 = null;
            for (Class<?> clazz = ReplaceBlockFeature.getClass(); clazz != null && clazz != Object.class; clazz = clazz.getSuperclass()) {
                for (Field field : clazz.getDeclaredFields()) {
                    if (Modifier.isStatic(field.getModifiers()) || !field.getType().getName().equals("net.minecraft.client.OptionInstance")) continue;
                    field.setAccessible(true);
                    Object object3 = field.get(ReplaceBlockFeature);
                    if (object3 == null) continue;
                    String string2 = More2.textOf(object3);
                    if (string2.contains("'" + string + "'")) {
                        OPT.put(string, object3);
                        return object3;
                    }
                    if (object2 != null || !string2.contains(string)) continue;
                    object2 = object3;
                }
            }
            if (object2 != null) {
                OPT.put(string, object2);
            }
            return object2;
        }
        catch (Throwable throwable) {
            return null;
        }
    }

    private static Field valueField(Object object) {
        for (Field field : object.getClass().getDeclaredFields()) {
            if (Modifier.isStatic(field.getModifiers()) || Modifier.isFinal(field.getModifiers()) || field.getType() != Object.class) continue;
            field.setAccessible(true);
            return field;
        }
        return null;
    }

    private static Object getOpt(Minecraft class_3102, String string) {
        try {
            Object object = More2.option(class_3102, string);
            Field field = object == null ? null : More2.valueField(object);
            return field == null ? null : field.get(object);
        }
        catch (Throwable throwable) {
            return null;
        }
    }

    private static boolean setOpt(Minecraft class_3102, String string, Object object) {
        try {
            Field field;
            Object object2 = More2.option(class_3102, string);
            Field field2 = field = object2 == null ? null : More2.valueField(object2);
            if (field == null) {
                return false;
            }
            field.set(object2, object);
            return true;
        }
        catch (Throwable throwable) {
            return false;
        }
    }

    private static void frameTick() {
        long l = System.nanoTime();
        long l2 = l - fLast;
        fLast = l;
        if (l2 >= 300000L && l2 < 2000000000L) {
            More2.FT[More2.fHead] = l2;
            fHead = (fHead + 1) % 1500;
            fCount = Math.min(1500, fCount + 1);
        }
    }

    private static long[] frames() {
        long[] lArray = new long[fCount];
        for (int i = 0; i < fCount; ++i) {
            lArray[i] = FT[Math.floorMod(fHead - fCount + i, 1500)];
        }
        return lArray;
    }

    private static double armorLeft(Minecraft class_3102, int n) {
        ItemStack class_17992 = class_3102.player.getItemBySlot(ARMOR_SLOTS[n]);
        if (class_17992 == null || class_17992.isEmpty() || !class_17992.isDamageableItem()) {
            return -1.0;
        }
        int n2 = class_17992.getMaxDamage();
        return n2 <= 0 ? -1.0 : (double)(n2 - class_17992.getDamageValue()) / (double)n2;
    }

    static {
        ARMOR_SLOTS = new EquipmentSlot[]{EquipmentSlot.HEAD, EquipmentSlot.CHEST, EquipmentSlot.LEGS, EquipmentSlot.FEET};
        ARMOR_NAMES = new String[]{"Mi\u011ffer", "G\u00f6\u011f\u00fcsl\u00fck", "Pantolon", "Bot"};
    }

    public static final class Fullbright
    extends HudModule {
        static volatile Fullbright inst;
        static Object origGamma;
        static Thread watcher;
        private boolean empty;

        public Fullbright() {
            super("fullbright", "Fullbright", "Karanl\u0131k yerleri de tamamen ayd\u0131nlat\u0131r (gece g\u00f6r\u00fc\u015f\u00fc gibi, parlakl\u0131\u011f\u0131 1500% yapar)", false, 380, 6);
            this.flag("label", "Ekranda yaz\u0131 g\u00f6ster", true);
            inst = this;
            Fullbright.startWatcher();
        }

        private static synchronized void startWatcher() {
            if (watcher != null) {
                return;
            }
            watcher = new Thread(() -> {
                while (true) {
                    try {
                        while (true) {
                            Thread.sleep(250L);
                            Fullbright.tick();
                        }
                    }
                    catch (Throwable throwable) {
                        continue;
                    }
                }
            }, "Corbel-Gorus");
            watcher.setDaemon(true);
            watcher.start();
        }

        private static void tick() {
            Object object;
            Minecraft class_3102 = Minecraft.getInstance();
            if (class_3102 == null || class_3102.options == null) {
                return;
            }
            Fullbright fullbright = inst;
            if (fullbright != null) {
                object = More2.getOpt(class_3102, "options.gamma");
                if (fullbright.enabled) {
                    Double d;
                    if (object instanceof Double && (d = (Double)object) < 14.5) {
                        if (origGamma == null) {
                            origGamma = d;
                        }
                        More2.setOpt(class_3102, "options.gamma", 15.0);
                    } else if (object instanceof Double) {
                        Double d2 = (Double)object;
                        if (origGamma == null) {
                            origGamma = 0.5;
                        }
                    }
                } else if (origGamma != null) {
                    More2.setOpt(class_3102, "options.gamma", origGamma);
                    origGamma = null;
                }
            }
            if ((object = Zoom.inst) != null && !((Zoom)object).enabled && Zoom.origFov != null) {
                More2.setOpt(class_3102, "options.fov", Zoom.origFov);
                Zoom.origFov = null;
            }
        }

        @Override
        protected List<String> lines(Minecraft class_3102) {
            this.empty = !this.flag("label");
            return this.empty ? List.of() : List.of("Fullbright: A\u00e7\u0131k");
        }

        @Override
        protected boolean boxed() {
            return !this.empty;
        }
    }

    public static final class Zoom
    extends HudModule {
        static volatile Zoom inst;
        static Object origFov;
        private boolean empty;

        public Zoom() {
            super("zoom", "Yak\u0131nla\u015ft\u0131rma (C)", "C tu\u015funu bas\u0131l\u0131 tutunca yak\u0131nla\u015ft\u0131r\u0131r, b\u0131rak\u0131nca eski haline d\u00f6ner", false, 380, 22);
            this.flag("label", "Ekranda yaz\u0131 g\u00f6ster", true);
            this.flag("extreme", "\u00c7ok yak\u0131n yak\u0131nla\u015ft\u0131r", false);
            inst = this;
            Fullbright.startWatcher();
        }

        @Override
        protected List<String> lines(Minecraft class_3102) {
            try {
                long l = class_3102.getWindow().handle();
                boolean bl = com.riven.tag.Compat.screen(class_3102) == null && com.riven.tag.Compat.keyDown(l, 67);
                Object object = More2.getOpt(class_3102, "options.fov");
                if (bl) {
                    Integer n;
                    if (origFov == null && object instanceof Integer) {
                        origFov = object;
                    }
                    if (origFov != null && !(n = Integer.valueOf(this.flag("extreme") ? 10 : 25)).equals(object)) {
                        More2.setOpt(class_3102, "options.fov", n);
                    }
                } else if (origFov != null) {
                    More2.setOpt(class_3102, "options.fov", origFov);
                    origFov = null;
                }
            }
            catch (Throwable throwable) {
                // empty catch block
            }
            this.empty = !this.flag("label");
            return this.empty ? List.of() : List.of("Yak\u0131nla\u015ft\u0131r: C tu\u015fu");
        }

        @Override
        protected boolean boxed() {
            return !this.empty;
        }
    }

    public static final class LowHealth
    extends Warn {
        public LowHealth() {
            super("canuyari", "D\u00fc\u015f\u00fck Can Uyar\u0131s\u0131", "Can\u0131n azald\u0131\u011f\u0131nda ekranda k\u0131rm\u0131z\u0131 uyar\u0131 g\u00f6sterir", 38);
            this.flag("half", "Can\u0131n yar\u0131s\u0131ndan azsa uyar (kapal\u0131ysa 3 kalp)", false);
        }

        @Override
        protected String warn(Minecraft class_3102) {
            if (class_3102.player == null) {
                return null;
            }
            float f = class_3102.player.getHealth();
            float f2 = this.flag("half") ? class_3102.player.getMaxHealth() / 2.0f : 6.0f;
            return f > 0.0f && f <= f2 ? String.format(Locale.ROOT, "D\u00dc\u015e\u00dcK CAN! %.1f", Float.valueOf(f)) : null;
        }

        @Override
        protected String sample() {
            return "D\u00dc\u015e\u00dcK CAN! 4.0";
        }
    }

    public static final class LowFood
    extends Warn {
        public LowFood() {
            super("aclikuyari", "A\u00e7l\u0131k Uyar\u0131s\u0131", "A\u00e7l\u0131k bar\u0131n azald\u0131\u011f\u0131nda uyar\u0131r", 54);
        }

        @Override
        protected String warn(Minecraft class_3102) {
            if (class_3102.player == null) {
                return null;
            }
            int n = class_3102.player.getFoodData().getFoodLevel();
            return n <= 6 ? "A\u00c7LIK! " + n + "/20" : null;
        }

        @Override
        protected String sample() {
            return "A\u00c7LIK! 5/20";
        }
    }

    public static final class ArmorWarn
    extends Warn {
        public ArmorWarn() {
            super("zirhuyari", "Z\u0131rh K\u0131r\u0131lma Uyar\u0131s\u0131", "Z\u0131rh par\u00e7as\u0131 k\u0131r\u0131lmak \u00fczereyken uyar\u0131r (%15 alt\u0131)", 70);
        }

        @Override
        protected String warn(Minecraft class_3102) {
            if (class_3102.player == null) {
                return null;
            }
            StringBuilder stringBuilder = new StringBuilder();
            for (int i = 0; i < 4; ++i) {
                double d = More2.armorLeft(class_3102, i);
                if (!(d >= 0.0) || !(d <= 0.15)) continue;
                stringBuilder.append(stringBuilder.length() > 0 ? ", " : "").append(ARMOR_NAMES[i]);
            }
            return stringBuilder.length() == 0 ? null : "ZIRH KIRILIYOR: " + String.valueOf(stringBuilder);
        }

        @Override
        protected String sample() {
            return "ZIRH KIRILIYOR: Bot";
        }
    }

    public static final class ArmorSummary
    extends HudModule {
        public ArmorSummary() {
            super("zirhozet", "Z\u0131rh \u00d6zeti", "Giydi\u011fin z\u0131rh\u0131n toplam kalan dayan\u0131kl\u0131l\u0131\u011f\u0131 (%)", false, 380, 86);
            this.flag("detail", "Par\u00e7a par\u00e7a g\u00f6ster", false);
        }

        @Override
        protected List<String> lines(Minecraft class_3102) {
            if (class_3102.player == null) {
                return List.of("Z\u0131rh: -");
            }
            ArrayList<String> arrayList = new ArrayList<String>();
            double d = 0.0;
            int n = 0;
            for (int i = 0; i < 4; ++i) {
                double d2 = More2.armorLeft(class_3102, i);
                if (!(d2 >= 0.0)) continue;
                d += d2;
                ++n;
                if (!this.flag("detail")) continue;
                arrayList.add(ARMOR_NAMES[i] + " %" + Math.round(d2 * 100.0));
            }
            if (n == 0) {
                return List.of("Z\u0131rh: yok");
            }
            if (arrayList.isEmpty()) {
                arrayList.add("Z\u0131rh: %" + Math.round(d / (double)n * 100.0));
            }
            return arrayList;
        }
    }

    public static final class MoveState
    extends HudModule {
        private static KeyMapping sprint;
        private static KeyMapping sneak;
        private static boolean tried;

        public MoveState() {
            super("hareket", "Ko\u015fma / E\u011filme", "Ko\u015fuyor, y\u00fcr\u00fcyor veya e\u011filiyor durumunu g\u00f6sterir", false, 380, 102);
        }

        private static String keyId(Object object) {
            try {
                for (Field field : object.getClass().getDeclaredFields()) {
                    if (Modifier.isStatic(field.getModifiers()) || field.getType() != String.class) continue;
                    field.setAccessible(true);
                    Object object2 = field.get(object);
                    return object2 == null ? "" : (String)object2;
                }
            }
            catch (Throwable throwable) {
                // empty catch block
            }
            return "";
        }

        private static void find(Minecraft class_3102) {
            if (tried) {
                return;
            }
            tried = true;
            try {
                Options ReplaceBlockFeature = class_3102.options;
                for (Class<?> clazz = ReplaceBlockFeature.getClass(); clazz != null && clazz != Object.class; clazz = clazz.getSuperclass()) {
                    for (Field field : clazz.getDeclaredFields()) {
                        String string;
                        if (Modifier.isStatic(field.getModifiers()) || !field.getType().getName().equals("net.minecraft.client.KeyMapping")) continue;
                        field.setAccessible(true);
                        Object object = field.get(ReplaceBlockFeature);
                        String string2 = string = object == null ? "" : MoveState.keyId(object);
                        if ("key.sprint".equals(string)) {
                            sprint = (KeyMapping)object;
                            continue;
                        }
                        if (!"key.sneak".equals(string)) continue;
                        sneak = (KeyMapping)object;
                    }
                }
            }
            catch (Throwable throwable) {
                // empty catch block
            }
        }

        @Override
        protected List<String> lines(Minecraft class_3102) {
            MoveState.find(class_3102);
            if (sprint == null && sneak == null) {
                return List.of("Hareket: ?");
            }
            if (sneak != null && sneak.isDown()) {
                return List.of("E\u011filiyor");
            }
            if (sprint != null && sprint.isDown()) {
                return List.of("Ko\u015fuyor");
            }
            return List.of("Y\u00fcr\u00fcyor");
        }
    }

    public static final class CombatBar
    extends HudModule {
        public CombatBar() {
            super("savaspaneli", "Sava\u015f Paneli", "FPS, ping ve CPS de\u011ferlerini tek sat\u0131rda g\u00f6sterir", false, 380, 118);
            this.flag("ping", "Ping g\u00f6ster", true);
            this.flag("cps", "CPS g\u00f6ster", true);
        }

        @Override
        protected List<String> lines(Minecraft class_3102) {
            StringBuilder stringBuilder = new StringBuilder("FPS " + HudManager.fps());
            if (this.flag("ping")) {
                Object object = "-";
                try {
                    PlayerInfo ServerMetricsSamplersProvider;
                    if (class_3102.getConnection() != null && class_3102.player != null && (ServerMetricsSamplersProvider = class_3102.getConnection().getPlayerInfo(class_3102.player.getUUID())) != null && ServerMetricsSamplersProvider.getLatency() > 0) {
                        object = ServerMetricsSamplersProvider.getLatency() + "ms";
                    }
                }
                catch (RuntimeException runtimeException) {
                    // empty catch block
                }
                stringBuilder.append("  |  Ping ").append((String)object);
            }
            if (this.flag("cps")) {
                stringBuilder.append("  |  CPS ").append(HudManager.leftCps()).append("-").append(HudManager.rightCps());
            }
            return List.of(stringBuilder.toString());
        }
    }

    public static final class Low1
    extends HudModule {
        public Low1() {
            super("fpsdusuk", "FPS D\u00fc\u015f\u00fck %1", "Ger\u00e7ek kare s\u00fcrelerinden %1 d\u00fc\u015f\u00fck FPS (tak\u0131lmalar\u0131 g\u00f6sterir)", false, 380, 134);
            this.flag("avg", "Ortalamay\u0131 da g\u00f6ster", true);
        }

        /*
         * WARNING - void declaration
         */
        @Override
        protected List<String> lines(Minecraft class_3102) {
            More2.frameTick();
            long[] frames = More2.frames();
            if (frames.length < 30) return List.of("%1 D\u00fc\u015f\u00fck: ...");
            long[] sortedFrames = frames.clone();
            Arrays.sort(sortedFrames);
            long p99FrameNanos = sortedFrames[Math.min(sortedFrames.length - 1, (int)(sortedFrames.length * 0.99))];
            long totalFrameNanos = 0L;
            for (long frameNanos : frames) totalFrameNanos += frameNanos;
            String line = "%1 D\u00fc\u015f\u00fck: " + Math.round(1.0E9 / (double)p99FrameNanos);
            if (this.flag("avg")) line += "  Ort: " + Math.round(1.0E9 / ((double)totalFrameNanos / frames.length));
            return List.of(line);
        }
    }

    public static final class FrameGraph
    extends Graph {
        public FrameGraph() {
            super("karegrafik", "Kare S\u00fcresi Grafi\u011fi", "Son karelerin s\u00fcresini (ms) \u00e7ubuk grafik olarak g\u00f6sterir; y\u00fcksek \u00e7ubuk = tak\u0131lma", 150);
        }

        @Override
        protected void drawBody(GuiGraphicsExtractor ConversionError, Font PackMetadataSection, Minecraft class_3102, int n, int n2, int n3, int n4) {
            More2.frameTick();
            long[] lArray = More2.frames();
            float[] fArray = new float[48];
            int[] nArray = new int[48];
            double d = 0.0;
            for (int i = 0; i < 48; ++i) {
                int n5 = lArray.length - 48 + i;
                if (n5 < 0) continue;
                double d2 = (double)lArray[n5] / 1000000.0;
                fArray[i] = (float)d2;
                nArray[i] = d2 <= 8.4 ? -11141291 : (d2 <= 16.8 ? -171 : -43691);
                d = d2;
            }
            this.text(ConversionError, PackMetadataSection, String.format(Locale.ROOT, "Kare: %.1f ms", d), n + 4, n2 + 3, this.color());
            this.bars(ConversionError, n, n2, n4, fArray, 34.0f, nArray);
        }
    }

    public static final class MemGraph
    extends Graph {
        private final float[] s = new float[48];
        private long last;

        public MemGraph() {
            super("bellekgrafik", "Bellek Grafi\u011fi", "Oyunun kulland\u0131\u011f\u0131 belle\u011fi (RAM) \u00e7ubuk grafik olarak g\u00f6sterir", 166);
        }

        @Override
        protected void drawBody(GuiGraphicsExtractor ConversionError, Font PackMetadataSection, Minecraft class_3102, int n, int n2, int n3, int n4) {
            Runtime runtime = Runtime.getRuntime();
            long l = runtime.totalMemory() - runtime.freeMemory();
            long l2 = System.nanoTime();
            if (l2 - this.last > 500000000L) {
                this.last = l2;
                System.arraycopy(this.s, 1, this.s, 0, 47);
                this.s[47] = (float)((double)l / (double)runtime.maxMemory() * 100.0);
            }
            this.text(ConversionError, PackMetadataSection, String.format(Locale.ROOT, "RAM: %d / %d MB", l >> 20, runtime.maxMemory() >> 20), n + 4, n2 + 3, this.color());
            int[] nArray = new int[48];
            for (int i = 0; i < 48; ++i) {
                nArray[i] = this.s[i] < 60.0f ? -11141291 : (this.s[i] < 85.0f ? -171 : -43691);
            }
            this.bars(ConversionError, n, n2, n4, this.s, 100.0f, nArray);
        }
    }

    public static final class GcInfo
    extends HudModule {
        public GcInfo() {
            super("gc", "\u00c7\u00f6p Toplama (GC)", "Java \u00e7\u00f6p toplay\u0131c\u0131n\u0131n \u00e7al\u0131\u015fma say\u0131s\u0131 ve toplam s\u00fcresi (\u00e7ok art\u0131yorsa RAM azd\u0131r)", false, 380, 182);
            this.flag("threads", "\u0130\u015f par\u00e7ac\u0131\u011f\u0131 say\u0131s\u0131n\u0131 g\u00f6ster", false);
        }

        @Override
        protected List<String> lines(Minecraft class_3102) {
            long l = 0L;
            long l2 = 0L;
            try {
                for (GarbageCollectorMXBean garbageCollectorMXBean : ManagementFactory.getGarbageCollectorMXBeans()) {
                    l += Math.max(0L, garbageCollectorMXBean.getCollectionCount());
                    l2 += Math.max(0L, garbageCollectorMXBean.getCollectionTime());
                }
            }
            catch (Throwable throwable) {
                return List.of("GC: ?");
            }
            ArrayList arrayList = new ArrayList();
            arrayList.add("GC: " + l + " kez, " + l2 + " ms");
            if (this.flag("threads")) {
                arrayList.add("\u0130\u015f par\u00e7ac\u0131\u011f\u0131: " + Thread.activeCount());
            }
            return arrayList;
        }
    }

    public static final class CpuLoad
    extends HudModule {
        private long lastNs;
        private String cache = "CPU: ...";

        public CpuLoad() {
            super("cpu", "CPU Y\u00fck\u00fc", "\u0130\u015flemci kullan\u0131m\u0131 (sistem ve oyun)", false, 380, 198);
        }

        @Override
        protected List<String> lines(Minecraft class_3102) {
            long l = System.nanoTime();
            if (l - this.lastNs > 1000000000L) {
                this.lastNs = l;
                try {
                    OperatingSystemMXBean operatingSystemMXBean = (OperatingSystemMXBean)ManagementFactory.getOperatingSystemMXBean();
                    double d = operatingSystemMXBean.getCpuLoad();
                    double d2 = operatingSystemMXBean.getProcessCpuLoad();
                    this.cache = d < 0.0 ? "CPU: ?" : "CPU: %" + Math.round(d * 100.0) + "  (oyun %" + Math.max(0L, Math.round(d2 * 100.0)) + ")";
                }
                catch (Throwable throwable) {
                    this.cache = "CPU: ?";
                }
            }
            return List.of(this.cache);
        }
    }

    public static final class GfxInfo
    extends HudModule {
        public GfxInfo() {
            super("grafikayar", "Grafik Ayarlar\u0131", "Render mesafesi, sim\u00fclasyon mesafesi ve FPS limitini g\u00f6sterir", false, 380, 214);
            this.flag("sim", "Sim\u00fclasyon mesafesini g\u00f6ster", false);
            this.flag("limit", "FPS limitini g\u00f6ster", true);
        }

        @Override
        protected List<String> lines(Minecraft class_3102) {
            Object object;
            ArrayList<String> arrayList = new ArrayList<String>();
            Object object2 = More2.getOpt(class_3102, "options.renderDistance");
            arrayList.add("Render: " + (String)(object2 == null ? "?" : String.valueOf(object2) + " chunk"));
            if (this.flag("sim")) {
                object = More2.getOpt(class_3102, "options.simulationDistance");
                arrayList.add("Sim\u00fclasyon: " + (String)(object == null ? "?" : String.valueOf(object) + " chunk"));
            }
            if (this.flag("limit")) {
                Integer n;
                object = More2.getOpt(class_3102, "options.framerateLimit");
                arrayList.add("FPS limiti: " + String.valueOf(object == null ? "?" : (object instanceof Integer && (n = (Integer)object) >= 260 ? "s\u0131n\u0131rs\u0131z" : object)));
            }
            return arrayList;
        }
    }

    private static abstract class Graph
    extends HudModule {
        protected static final int N = 48;

        protected Graph(String string, String string2, String string3, int n) {
            super(string, string2, string3, false, 380, n);
        }

        @Override
        public int width(Font PackMetadataSection, Minecraft class_3102) {
            return 104;
        }

        @Override
        public int height(Font PackMetadataSection, Minecraft class_3102) {
            return 38;
        }

        protected void bars(GuiGraphicsExtractor ConversionError, int n, int n2, int n3, float[] fArray, float f, int[] nArray) {
            int n4 = n2 + 14;
            int n5 = n2 + n3 - 3;
            int n6 = n5 - n4;
            for (int i = 0; i < fArray.length; ++i) {
                if (fArray[i] <= 0.0f) continue;
                int n7 = Math.max(1, Math.min(n6, (int)(fArray[i] * (float)n6 / f)));
                int n8 = n + 4 + i * 2;
                ConversionError.fill(n8, n5 - n7, n8 + 2, n5, nArray[i]);
            }
        }
    }

    private static abstract class Warn
    extends HudModule {
        private boolean empty = true;

        protected Warn(String string, String string2, String string3, int n) {
            super(string, string2, string3, false, 380, n);
        }

        @Override
        public int color() {
            return this.colorIndex == 0 ? -43691 : super.color();
        }

        protected abstract String warn(Minecraft var1);

        protected abstract String sample();

        @Override
        protected List<String> lines(Minecraft class_3102) {
            String object = null;
            try {
                object = this.warn(class_3102);
            }
            catch (Throwable throwable) {
                // empty catch block
            }
            if (object == null && More2.menuOpen(class_3102)) {
                object = this.sample() + " (\u00f6rnek)";
            }
            this.empty = object == null;
            return object == null ? List.of() : List.of(object);
        }

        @Override
        protected boolean boxed() {
            return !this.empty;
        }
    }
}

