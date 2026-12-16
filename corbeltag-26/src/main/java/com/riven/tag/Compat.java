package com.riven.tag;

import java.lang.invoke.MethodHandle;
import java.lang.invoke.MethodHandles;
import java.lang.reflect.Method;
import java.nio.ByteBuffer;
import net.minecraft.client.gui.Font;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.Minecraft;
import net.minecraft.client.gui.screens.Screen;

/**
 * Surumler arasi uyumluluk katmani (Minecraft 1.21 - 1.21.11, Fabric).
 * drawText donus tipi (int / void) ve matris yigini (MatrixStack / Matrix3x2fStack)
 * surume gore degistigi icin bu cagrilar burada yansima ile yapilir.
 */
public final class Compat {
    private static boolean ready;
    private static MethodHandle text;
    private static MethodHandle shadow;

    private Compat() {
    }

    /** Minecraft 26.2 moved the active screen from Minecraft to Gui. */
    public static Screen screen(Minecraft mc) {
        try {
            try { return (Screen) Minecraft.class.getField("screen").get(mc); }
            catch (NoSuchFieldException ignored) {
                Object gui = Minecraft.class.getField("gui").get(mc);
                return (Screen) gui.getClass().getMethod("screen").invoke(gui);
            }
        } catch (Throwable ignored) { return null; }
    }

    /** Minecraft 26.2 renamed setScreen to setScreenAndShow. */
    public static void setScreen(Minecraft mc, Screen screen) {
        try {
            try { Minecraft.class.getMethod("setScreen", Screen.class).invoke(mc, screen); }
            catch (NoSuchMethodException ignored) { Minecraft.class.getMethod("setScreenAndShow", Screen.class).invoke(mc, screen); }
        } catch (Throwable ignored) { }
    }

    /** The hide-HUD option moved to Hud.isHidden() in Minecraft 26.2. */
    public static boolean hudHidden(Minecraft mc) {
        try {
            return Minecraft.class.getField("options").get(mc).getClass().getField("hideGui").getBoolean(Minecraft.class.getField("options").get(mc));
        } catch (Throwable ignored) {
            try {
                Object gui = Minecraft.class.getField("gui").get(mc);
                Object hud = gui.getClass().getField("hud").get(gui);
                return (boolean) hud.getClass().getMethod("isHidden").invoke(hud);
            } catch (Throwable ignoredAgain) { return false; }
        }
    }

    /** Reads a held key using GLFW on 26.1/26.2 and SDL3 on 26.3+. */
    public static boolean keyDown(long window, int glfwCode) {
        try {
            Class<?> glfw = Class.forName("org.lwjgl.glfw.GLFW");
            return (int) glfw.getMethod("glfwGetKey", long.class, int.class).invoke(null, window, glfwCode) == 1;
        } catch (Throwable noGlfw) {
            int scancode = switch (glfwCode) {
                case 82 -> 21; // R
                case 71 -> 10; // G
                case 72 -> 11; // H
                case 74 -> 13; // J
                case 75 -> 14; // K
                case 86 -> 25; // V
                case 66 -> 5;  // B
                case 88 -> 27; // X
                case 90 -> 29; // Z
                case 67 -> 6;  // C
                case 295 -> 59; // F6
                case 296 -> 60; // F7
                case 297 -> 61; // F8
                case 344 -> 229; // Right Shift
                case 257 -> 40; // Enter
                case 335 -> 88; // Keypad Enter
                case 32 -> 44; // Space
                case 265 -> 82; // Up
                case 264 -> 81; // Down
                default -> -1;
            };
            if (scancode < 0) return false;
            try {
                Class<?> sdlKeyboard = Class.forName("org.lwjgl.sdl.SDLKeyboard");
                ByteBuffer state = (ByteBuffer) sdlKeyboard.getMethod("SDL_GetKeyboardState").invoke(null);
                return state != null && scancode < state.limit() && state.get(scancode) != 0;
            } catch (Throwable ignored) { return false; }
        }
    }

    /** Reads held mouse buttons through Minecraft's input handler on SDL builds. */
    public static boolean mouseDown(long window, int button) {
        try {
            Class<?> glfw = Class.forName("org.lwjgl.glfw.GLFW");
            return (int) glfw.getMethod("glfwGetMouseButton", long.class, int.class).invoke(null, window, button) == 1;
        } catch (Throwable noGlfw) {
            try {
                Object mc = Minecraft.class.getMethod("getInstance").invoke(null);
                Object handler = Minecraft.class.getField("mouseHandler").get(mc);
                String method = button == 0 ? "isLeftPressed" : button == 1 ? "isRightPressed" : "isMiddlePressed";
                return (boolean) handler.getClass().getMethod(method).invoke(handler);
            } catch (Throwable ignored) { return false; }
        }
    }

    private static MethodHandle adapt(Method m) throws Exception {
        MethodHandle mh = MethodHandles.publicLookup().unreflect(m);
        return mh.asType(mh.type().changeReturnType(void.class));
    }

    private static synchronized void init() {
        if (ready) {
            return;
        }
        ready = true;
        try {
            for (Method m : GuiGraphicsExtractor.class.getMethods()) {
                if (m.getName().equals("text") && m.getParameterCount() == 6) {
                    text = adapt(m);
                } else if (m.getName().equals("text") && m.getParameterCount() == 5) {
                    shadow = adapt(m);
                }
            }
        } catch (Throwable t) {
            // bulunamazsa yazi cizilmez, oyun cokmez
        }
    }

    /** drawText(font, yazi, x, y, renk, golge) - donus tipinden bagimsiz. */
    public static void text(GuiGraphicsExtractor g, Font f, String s, int x, int y, int color, boolean sh) {
        if (!ready) {
            init();
        }
        try {
            if (text != null) {
                text.invokeExact(g, f, s, x, y, color, sh);
            }
        } catch (Throwable t) {
            // yok say
        }
    }

    /** drawTextWithShadow(font, yazi, x, y, renk). */
    public static void textShadow(GuiGraphicsExtractor g, Font f, String s, int x, int y, int color) {
        if (!ready) {
            init();
        }
        try {
            if (shadow != null) {
                shadow.invokeExact(g, f, s, x, y, color);
            } else if (text != null) {
                text.invokeExact(g, f, s, x, y, color, true);
            }
        } catch (Throwable t) {
            // yok say
        }
    }

    private static Method find(Object o, String name, int count) {
        for (Method m : o.getClass().getMethods()) {
            if (m.getName().equals(name) && m.getParameterCount() == count) {
                boolean prim = true;
                for (Class<?> p : m.getParameterTypes()) {
                    if (!p.isPrimitive()) {
                        prim = false;
                    }
                }
                if (prim) {
                    return m;
                }
            }
        }
        return null;
    }

    private static void call(Object o, String name, Object... args) throws Exception {
        Method m = find(o, name, args.length);
        if (m == null) {
            throw new NoSuchMethodException(name);
        }
        m.invoke(o, args);
    }

    /** Matrisi it, (x,y)'ye tasi ve s kat buyut. Basarisizsa false. */
    public static boolean pushScale(GuiGraphicsExtractor g, float x, float y, float s) {
        try {
            Object m = g.pose();
            if (find(m, "pushMatrix", 0) != null) {
                call(m, "pushMatrix");
                call(m, "translate", x, y);
                call(m, "scale", s, s);
            } else {
                call(m, "pushPose");
                call(m, "translate", x, y, 0.0f);
                call(m, "scale", s, s, 1.0f);
            }
            return true;
        } catch (Throwable t) {
            popScale(g);
            return false;
        }
    }

    public static void popScale(GuiGraphicsExtractor g) {
        try {
            Object m = g.pose();
            if (find(m, "popMatrix", 0) != null) {
                call(m, "popMatrix");
            } else {
                call(m, "popPose");
            }
        } catch (Throwable t) {
            // yok say
        }
    }
}
