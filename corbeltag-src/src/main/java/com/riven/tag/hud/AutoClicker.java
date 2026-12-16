/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  net.fabricmc.loader.api.FabricLoader
 *  net.minecraft.class_310
 *  net.minecraft.class_315
 *  net.minecraft.class_327
 *  net.minecraft.class_332
 *  net.minecraft.class_746
 *  org.lwjgl.glfw.GLFW
 *  org.lwjgl.glfw.GLFWMouseButtonCallback
 *  org.lwjgl.glfw.GLFWMouseButtonCallbackI
 */
package com.riven.tag.hud;

import com.riven.tag.hud.HudManager;
import com.riven.tag.hud.HudModule;
import java.io.InputStream;
import java.io.OutputStream;
import java.lang.reflect.Field;
import java.lang.reflect.Method;
import java.nio.file.Files;
import java.nio.file.LinkOption;
import java.nio.file.OpenOption;
import java.nio.file.Path;
import java.util.ArrayDeque;
import java.util.Properties;
import net.fabricmc.loader.api.FabricLoader;
import net.minecraft.class_310;
import net.minecraft.class_315;
import net.minecraft.class_327;
import net.minecraft.class_332;
import net.minecraft.class_746;
import org.lwjgl.glfw.GLFW;
import org.lwjgl.glfw.GLFWMouseButtonCallback;
import org.lwjgl.glfw.GLFWMouseButtonCallbackI;

public final class AutoClicker {
    static boolean leftOn = true;
    static boolean rightOn = false;
    static boolean hold = true;
    static int lcps = 10;
    static int rcps = 10;
    static int keyIdx = 0;
    static int px = 6;
    static int py = Integer.MIN_VALUE;
    static HudModule mod;
    static String err;
    private static final String[] KEY_NAMES;
    private static final int[] KEY_CODES;
    private static long last;
    private static double accL;
    private static double accR;
    private static boolean pk;
    private static boolean resolved;
    private static Method atk;
    private static Method use;
    private static Field atkCd;
    static int sentL;
    static int sentR;
    static boolean skipBlock;
    private static final int W = 172;
    private static final int H = 120;
    private static final int HEAD = 14;
    private static final int ROW = 14;
    private static boolean dragPanel;
    private static boolean sliderL;
    private static boolean sliderR;
    private static boolean prevDownUi;
    private static int offX;
    private static int offY;

    private AutoClicker() {
    }

    private static Path file() {
        return FabricLoader.getInstance().getConfigDir().resolve("riven-autoclicker.properties");
    }

    private static void load() {
        try {
            Path path = AutoClicker.file();
            if (!Files.isRegularFile(path, new LinkOption[0])) {
                return;
            }
            Properties properties = new Properties();
            try (Object object = Files.newInputStream(path, new OpenOption[0]);){
                properties.load((InputStream)object);
            }
            leftOn = Boolean.parseBoolean(properties.getProperty("leftOn", "true"));
            rightOn = Boolean.parseBoolean(properties.getProperty("rightOn", "false"));
            hold = Boolean.parseBoolean(properties.getProperty("hold", "true"));
            lcps = AutoClicker.clampCps(Integer.parseInt(properties.getProperty("lcps", "10")));
            rcps = AutoClicker.clampCps(Integer.parseInt(properties.getProperty("rcps", "10")));
            keyIdx = Math.max(0, Math.min(KEY_CODES.length - 1, Integer.parseInt(properties.getProperty("key", "0"))));
            px = Integer.parseInt(properties.getProperty("px", "6"));
            object = properties.getProperty("py");
            if (object != null) {
                py = Integer.parseInt((String)object);
            }
        }
        catch (Throwable throwable) {
            // empty catch block
        }
    }

    static void save() {
        try {
            Properties properties = new Properties();
            properties.setProperty("leftOn", String.valueOf(leftOn));
            properties.setProperty("rightOn", String.valueOf(rightOn));
            properties.setProperty("hold", String.valueOf(hold));
            properties.setProperty("lcps", String.valueOf(lcps));
            properties.setProperty("rcps", String.valueOf(rcps));
            properties.setProperty("key", String.valueOf(keyIdx));
            properties.setProperty("px", String.valueOf(px));
            if (py != Integer.MIN_VALUE) {
                properties.setProperty("py", String.valueOf(py));
            }
            try (OutputStream outputStream = Files.newOutputStream(AutoClicker.file(), new OpenOption[0]);){
                properties.store(outputStream, "Corbel Auto Clicker");
            }
        }
        catch (Throwable throwable) {
            // empty catch block
        }
    }

    static int clampCps(int n) {
        return Math.max(1, Math.min(40, n));
    }

    private static void saveModule() {
        try {
            HudManager.save();
        }
        catch (Throwable throwable) {
            // empty catch block
        }
    }

    private static Method find(Class<?> clazz, String ... stringArray) {
        for (String string : stringArray) {
            try {
                Method method = clazz.getDeclaredMethod(string, new Class[0]);
                method.setAccessible(true);
                return method;
            }
            catch (Throwable throwable) {
            }
        }
        return null;
    }

    private static void resolve() {
        if (resolved) {
            return;
        }
        resolved = true;
        atk = AutoClicker.find(class_310.class, "method_1536");
        use = AutoClicker.find(class_310.class, "method_1583");
        try {
            atkCd = class_310.class.getDeclaredField("field_1771");
            atkCd.setAccessible(true);
        }
        catch (Throwable throwable) {
            // empty catch block
        }
    }

    private static Object call(Object object, String string) {
        try {
            Method method = object.getClass().getMethod(string, new Class[0]);
            return method.invoke(object, new Object[0]);
        }
        catch (Throwable throwable) {
            try {
                Method method = object.getClass().getDeclaredMethod(string, new Class[0]);
                method.setAccessible(true);
                return method.invoke(object, new Object[0]);
            }
            catch (Throwable throwable2) {
                return null;
            }
        }
    }

    private static boolean lookingAtBlock(class_310 class_3102) {
        try {
            Enum enum_;
            Field field = class_310.class.getDeclaredField("field_1765");
            field.setAccessible(true);
            Object object = field.get(class_3102);
            if (object == null) {
                return false;
            }
            Object object2 = AutoClicker.call(object, "method_17783");
            return object2 instanceof Enum && (enum_ = (Enum)object2).name().equals("BLOCK");
        }
        catch (Throwable throwable) {
            return false;
        }
    }

    private static boolean usingItem(Object object) {
        Boolean bl;
        Object object2 = AutoClicker.call(object, "method_6115");
        return object2 instanceof Boolean && (bl = (Boolean)object2) != false;
    }

    private static boolean bump(class_310 class_3102, String string) {
        try {
            class_315 class_3152 = class_3102.field_1690;
            Field field = class_3152.getClass().getField(string);
            Object object = field.get(class_3152);
            Field field2 = object.getClass().getDeclaredField("field_1661");
            field2.setAccessible(true);
            field2.setInt(object, field2.getInt(object) + 1);
            return true;
        }
        catch (Throwable throwable) {
            return false;
        }
    }

    private static void count(boolean bl) {
        try {
            Field field = HudManager.class.getDeclaredField(bl ? "LEFT" : "RIGHT");
            field.setAccessible(true);
            ((ArrayDeque)field.get(null)).addLast(System.currentTimeMillis());
        }
        catch (Throwable throwable) {
            // empty catch block
        }
    }

    private static boolean inject(class_310 class_3102, int n) {
        try {
            long l = class_3102.method_22683().method_4490();
            GLFWMouseButtonCallback gLFWMouseButtonCallback = GLFW.glfwSetMouseButtonCallback((long)l, null);
            if (gLFWMouseButtonCallback == null) {
                return false;
            }
            try {
                GLFW.glfwSetMouseButtonCallback((long)l, (GLFWMouseButtonCallbackI)gLFWMouseButtonCallback);
            }
            catch (Throwable throwable) {
                err = "Callback geri yuklenemedi";
            }
            gLFWMouseButtonCallback.invoke(l, n, 1, 0);
            gLFWMouseButtonCallback.invoke(l, n, 0, 0);
            return true;
        }
        catch (Throwable throwable) {
            return false;
        }
    }

    private static void click(class_310 class_3102, boolean bl) {
        block13: {
            AutoClicker.resolve();
            try {
                if (bl) {
                    if (AutoClicker.inject(class_3102, 0)) {
                        ++sentL;
                        AutoClicker.count(true);
                        return;
                    }
                    if (atk != null) {
                        if (atkCd != null) {
                            try {
                                atkCd.setInt(class_3102, 0);
                            }
                            catch (Throwable throwable) {
                                // empty catch block
                            }
                        }
                        atk.invoke((Object)class_3102, new Object[0]);
                        ++sentL;
                        AutoClicker.count(true);
                        return;
                    }
                    if (AutoClicker.bump(class_3102, "field_1886")) {
                        ++sentL;
                        AutoClicker.count(true);
                    } else {
                        err = "Sol t\u0131k y\u00f6ntemi bulunamad\u0131";
                    }
                    break block13;
                }
                if (use != null) {
                    use.invoke((Object)class_3102, new Object[0]);
                    ++sentR;
                    AutoClicker.count(false);
                    return;
                }
                if (AutoClicker.bump(class_3102, "field_1904")) {
                    ++sentR;
                    AutoClicker.count(false);
                } else {
                    err = "Sa\u011f t\u0131k y\u00f6ntemi bulunamad\u0131";
                }
            }
            catch (Throwable throwable) {
                err = String.valueOf(throwable.getCause() != null ? throwable.getCause() : throwable);
            }
        }
    }

    private static void notify(class_310 class_3102, String string) {
        try {
            Class<?> clazz = Class.forName("net.minecraft.class_2561");
            Object object = clazz.getMethod("method_43470", String.class).invoke(null, string);
            class_746 class_7462 = class_3102.field_1724;
            class_7462.getClass().getMethod("method_7353", clazz, Boolean.TYPE).invoke((Object)class_7462, object, true);
        }
        catch (Throwable throwable) {
            // empty catch block
        }
    }

    public static void tick() {
        try {
            int n;
            int n2;
            boolean bl;
            class_310 class_3102 = class_310.method_1551();
            if (class_3102 == null || class_3102.field_1724 == null || mod == null) {
                last = 0L;
                return;
            }
            long l = System.nanoTime();
            double d = last == 0L ? 0.0 : (double)(l - last) / 1.0E9;
            last = l;
            if (d > 0.25) {
                d = 0.25;
            }
            long l2 = class_3102.method_22683().method_4490();
            int n3 = KEY_CODES[keyIdx];
            boolean bl2 = bl = n3 != 0 && GLFW.glfwGetKey((long)l2, (int)n3) == 1;
            if (bl && !pk && class_3102.field_1755 == null) {
                AutoClicker.mod.enabled = !AutoClicker.mod.enabled;
                AutoClicker.saveModule();
                AutoClicker.notify(class_3102, "Auto Clicker: " + (AutoClicker.mod.enabled ? "A\u00c7IK" : "KAPALI"));
            }
            pk = bl;
            if (!AutoClicker.mod.enabled || class_3102.field_1755 != null) {
                accL = 0.0;
                accR = 0.0;
                return;
            }
            boolean bl3 = leftOn && (!hold || GLFW.glfwGetMouseButton((long)l2, (int)0) == 1);
            boolean bl4 = skipBlock = bl3 && AutoClicker.lookingAtBlock(class_3102);
            if (bl3 && !skipBlock) {
                n2 = Math.min((int)(accL += d * (double)lcps), 6);
                accL -= (double)((int)accL);
                for (n = 0; n < n2; ++n) {
                    AutoClicker.click(class_3102, true);
                }
            } else {
                accL = 0.0;
            }
            if (!(!rightOn || hold && GLFW.glfwGetMouseButton((long)l2, (int)1) != 1 || AutoClicker.usingItem(class_3102.field_1724))) {
                n2 = Math.min((int)(accR += d * (double)rcps), 6);
                accR -= (double)((int)accR);
                for (n = 0; n < n2; ++n) {
                    AutoClicker.click(class_3102, false);
                }
            } else {
                accR = 0.0;
            }
        }
        catch (Throwable throwable) {
            err = throwable.toString();
        }
    }

    static String status() {
        if (err != null) {
            return "AC hata: " + err;
        }
        StringBuilder stringBuilder = new StringBuilder("AC ");
        stringBuilder.append((String)(leftOn ? "Sol " + lcps + " [" + sentL + "]" : "Sol -")).append("  ").append((String)(rightOn ? "Sa\u011f " + rcps + " [" + sentR + "]" : "Sa\u011f -"));
        if (hold) {
            stringBuilder.append(" (bas\u0131l\u0131)");
        }
        if (skipBlock) {
            stringBuilder.append(" [blok: atland\u0131]");
        }
        return stringBuilder.toString();
    }

    private static int y0(int n) {
        return py == Integer.MIN_VALUE ? Math.max(0, n - 120 - 6) : Math.max(0, Math.min(py, n - 20));
    }

    private static int x0(int n) {
        return Math.max(0, Math.min(px, n - 40));
    }

    private static boolean in(int n, int n2, int n3, int n4, int n5, int n6) {
        return n >= n3 && n < n3 + n5 && n2 >= n4 && n2 < n4 + n6;
    }

    private static int sliderValue(int n, int n2, int n3) {
        double d = (double)(n - n2) / (double)(n3 - 1);
        return AutoClicker.clampCps(1 + (int)Math.round(Math.max(0.0, Math.min(1.0, d)) * 39.0));
    }

    public static int input(int n, int n2, int n3, int n4, int n5, int n6) {
        int n7 = AutoClicker.x0(n5);
        int n8 = AutoClicker.y0(n6);
        int n9 = n8 + 16 + 28;
        int n10 = n8 + 16 + 56;
        int n11 = n7 + 22;
        int n12 = 88;
        if (dragPanel) {
            if (n3 == 0) {
                dragPanel = false;
                px = n7;
                py = n8;
                AutoClicker.save();
            } else {
                px = Math.max(0, Math.min(n - offX, n5 - 40));
                py = Math.max(0, Math.min(n2 - offY, n6 - 20));
            }
            return 0;
        }
        if (sliderL || sliderR) {
            if (n3 == 0) {
                sliderR = false;
                sliderL = false;
                AutoClicker.save();
            } else if (sliderL) {
                lcps = AutoClicker.sliderValue(n, n11, n12);
            } else {
                rcps = AutoClicker.sliderValue(n, n11, n12);
            }
            return 0;
        }
        if (n4 == 0) {
            return n4;
        }
        if (!AutoClicker.in(n, n2, n7, n8, 172, 120)) {
            return n4;
        }
        if (n2 < n8 + 14) {
            dragPanel = true;
            offX = n - n7;
            offY = n2 - n8;
            return 0;
        }
        int n13 = (n2 - (n8 + 16)) / 14;
        int n14 = n8 + 16 + n13 * 14;
        switch (n13) {
            case 0: {
                if (mod == null) break;
                AutoClicker.mod.enabled = !AutoClicker.mod.enabled;
                AutoClicker.saveModule();
                break;
            }
            case 1: {
                leftOn = !leftOn;
                AutoClicker.save();
                break;
            }
            case 3: {
                rightOn = !rightOn;
                AutoClicker.save();
                break;
            }
            case 5: {
                hold = !hold;
                AutoClicker.save();
                break;
            }
            case 6: {
                keyIdx = (keyIdx + 1) % KEY_CODES.length;
                AutoClicker.save();
                break;
            }
            case 2: 
            case 4: {
                int n15;
                boolean bl = n13 == 2;
                int n16 = n15 = bl ? lcps : rcps;
                if (AutoClicker.in(n, n2, n7 + 6, n14 + 1, 12, 12)) {
                    --n15;
                } else if (AutoClicker.in(n, n2, n7 + 114, n14 + 1, 12, 12)) {
                    ++n15;
                } else if (AutoClicker.in(n, n2, n11 - 2, n14, n12 + 4, 14)) {
                    n15 = AutoClicker.sliderValue(n, n11, n12);
                    if (bl) {
                        sliderL = true;
                    } else {
                        sliderR = true;
                    }
                }
                n15 = AutoClicker.clampCps(n15);
                if (bl) {
                    lcps = n15;
                } else {
                    rcps = n15;
                }
                AutoClicker.save();
                break;
            }
        }
        return 0;
    }

    private static void sw(class_332 class_3322, int n, int n2, boolean bl) {
        class_3322.method_25294(n, n2, n + 20, n2 + 8, bl ? -13780885 : -12301739);
        int n3 = bl ? n + 12 : n + 1;
        class_3322.method_25294(n3, n2 + 1, n3 + 7, n2 + 7, -1);
    }

    private static void txt(class_332 class_3322, class_327 class_3272, String string, int n, int n2, int n3) {
        class_3322.method_51433(class_3272, string, n, n2, n3, false);
    }

    private static void btn(class_332 class_3322, class_327 class_3272, int n, int n2, int n3, int n4, String string) {
        class_3322.method_25294(n, n2, n + n3, n2 + n4, -13880512);
        AutoClicker.txt(class_3322, class_3272, string, n + (n3 - class_3272.method_1727(string)) / 2, n2 + (n4 - 8) / 2 + 1, -1);
    }

    private static void cpsRow(class_332 class_3322, class_327 class_3272, int n, int n2, int n3, boolean bl) {
        AutoClicker.btn(class_3322, class_3272, n + 6, n2 + 1, 12, 12, "-");
        int n4 = n + 22;
        int n5 = 88;
        class_3322.method_25294(n4, n2 + 5, n4 + n5, n2 + 9, -13880512);
        int n6 = (int)Math.round((double)(n3 - 1) / 39.0 * (double)(n5 - 4));
        class_3322.method_25294(n4, n2 + 5, n4 + 2 + n6, n2 + 9, bl ? -13780885 : -9735552);
        class_3322.method_25294(n4 + n6, n2 + 3, n4 + n6 + 4, n2 + 11, -1);
        AutoClicker.btn(class_3322, class_3272, n + 114, n2 + 1, 12, 12, "+");
        AutoClicker.txt(class_3322, class_3272, n3 + " CPS", n + 132, n2 + 3, bl ? -1 : -7696488);
    }

    public static void draw(class_332 class_3322, int n, int n2, int n3, int n4) {
        try {
            class_327 class_3272 = class_310.method_1551().field_1772;
            int n5 = AutoClicker.x0(n3);
            int n6 = AutoClicker.y0(n4);
            class_3322.method_25294(n5, n6, n5 + 172, n6 + 120, -267381736);
            class_3322.method_25294(n5, n6, n5 + 172, n6 + 14, -14933200);
            class_3322.method_25294(n5, n6, n5 + 172, n6 + 1, -13780885);
            AutoClicker.txt(class_3322, class_3272, "Auto Clicker", n5 + 6, n6 + 3, -13780885);
            AutoClicker.txt(class_3322, class_3272, "(s\u00fcr\u00fckle)", n5 + 172 - 6 - class_3272.method_1727("(s\u00fcr\u00fckle)"), n6 + 3, -7696488);
            int n7 = n6 + 16;
            AutoClicker.txt(class_3322, class_3272, "Aktif (genel)", n5 + 6, n7 + 3, -1);
            AutoClicker.sw(class_3322, n5 + 172 - 26, n7 + 3, mod != null && AutoClicker.mod.enabled);
            AutoClicker.txt(class_3322, class_3272, "Sol t\u0131k", n5 + 6, (n7 += 14) + 3, -1);
            AutoClicker.sw(class_3322, n5 + 172 - 26, n7 + 3, leftOn);
            AutoClicker.cpsRow(class_3322, class_3272, n5, n7 += 14, lcps, leftOn);
            AutoClicker.txt(class_3322, class_3272, "Sa\u011f t\u0131k", n5 + 6, (n7 += 14) + 3, -1);
            AutoClicker.sw(class_3322, n5 + 172 - 26, n7 + 3, rightOn);
            AutoClicker.cpsRow(class_3322, class_3272, n5, n7 += 14, rcps, rightOn);
            AutoClicker.txt(class_3322, class_3272, "Sadece tu\u015f bas\u0131l\u0131yken", n5 + 6, (n7 += 14) + 3, -1);
            AutoClicker.sw(class_3322, n5 + 172 - 26, n7 + 3, hold);
            AutoClicker.txt(class_3322, class_3272, "A\u00e7/Kapa tu\u015fu", n5 + 6, (n7 += 14) + 3, -1);
            AutoClicker.btn(class_3322, class_3272, n5 + 172 - 46, n7 + 1, 40, 12, KEY_NAMES[keyIdx]);
        }
        catch (Throwable throwable) {
            err = throwable.toString();
        }
    }

    static {
        KEY_NAMES = new String[]{"Yok", "R", "G", "H", "J", "K", "V", "B", "X", "Z", "C", "F6", "F7", "F8"};
        KEY_CODES = new int[]{0, 82, 71, 72, 74, 75, 86, 66, 88, 90, 67, 295, 296, 297};
        AutoClicker.load();
        prevDownUi = true;
    }
}

