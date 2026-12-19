package com.riven.tag;

import java.lang.reflect.Method;

/**
 * Surumden bagimsiz klavye/fare okuma katmani (1.21 - 26.3).
 * 26.2'ye kadar Minecraft GLFW kullanir; 26.3'ten itibaren GLFW yoktur, pencere/girdi SDL3'tur ve tus kodlari
 * SDL scancode'udur. Bu sinif GLFW tus kodlariyla ({@code GLFW_KEY_*}) calisir; GLFW varsa dogrudan GLFW'yi,
 * yoksa InputConstants.isKeyDown(int) + SDL fare durumunu kullanir. Tamamen yansimayla yazildigi icin
 * hicbir surumde derleme/yukleme (NoClassDefFoundError) sorunu cikarmaz.
 */
public final class Input {
    private static boolean ready;
    private static boolean glfw;
    private static Method glfwKey;
    private static Method glfwMouse;
    private static Method glfwSetCb;
    private static Method keyDown1;
    private static Method sdlMouse;
    private static Object mouseHandlerHolder;

    private Input() {
    }

    private static Class<?> cls(String... names) {
        for (String n : names) {
            try {
                return Class.forName(n, false, Input.class.getClassLoader());
            } catch (Throwable t) {
                // sonrakini dene
            }
        }
        return null;
    }

    private static Object call(Object target, Class<?> c, String... names) {
        for (String n : names) {
            try {
                Method m = c.getMethod(n);
                return m.invoke(target);
            } catch (Throwable t) {
                // sonrakini dene
            }
        }
        return null;
    }

    private static synchronized void init() {
        if (ready) {
            return;
        }
        ready = true;
        try {
            Class<?> g = cls("org.lwjgl.glfw.GLFW");
            if (g != null) {
                glfw = true;
                glfwKey = g.getMethod("glfwGetKey", long.class, int.class);
                glfwMouse = g.getMethod("glfwGetMouseButton", long.class, int.class);
                return;
            }
        } catch (Throwable t) {
            glfw = false;
        }
        try {
            Class<?> ic = cls("net.minecraft.class_3675", "com.mojang.blaze3d.platform.InputConstants");
            if (ic != null) {
                keyDown1 = ic.getMethod("isKeyDown", int.class);
            }
        } catch (Throwable t) {
            // tus okunamaz
        }
        try {
            Class<?> sm = cls("org.lwjgl.sdl.SDLMouse");
            if (sm != null) {
                sdlMouse = sm.getMethod("SDL_GetMouseState", float[].class, float[].class);
            }
        } catch (Throwable t) {
            // fare okunamaz
        }
    }

    private static long handle() {
        try {
            Class<?> mc = cls("net.minecraft.class_310", "net.minecraft.client.Minecraft");
            Object inst = mc.getMethod(java.util.Arrays.asList(mc.getMethods()).stream().anyMatch(m -> m.getName().equals("getInstance")) ? "getInstance" : "method_1551").invoke(null);
            Object win = call(inst, mc, "method_22683", "getWindow");
            Object h = call(win, win.getClass(), "method_4490", "handle", "getHandle");
            return h instanceof Long ? (Long) h : 0L;
        } catch (Throwable t) {
            return 0L;
        }
    }

    /** GLFW tus kodunu SDL scancode'una cevirir (0 = bilinmiyor). */
    static int toSdl(int k) {
        if (k >= 65 && k <= 90) return 4 + (k - 65);
        if (k >= 49 && k <= 57) return 30 + (k - 49);
        if (k == 48) return 39;
        if (k >= 290 && k <= 301) return 58 + (k - 290);
        if (k >= 302 && k <= 313) return 104 + (k - 302);
        if (k >= 321 && k <= 329) return 89 + (k - 321);
        switch (k) {
            case 32: return 44;
            case 256: return 41;
            case 257: return 40;
            case 258: return 43;
            case 259: return 42;
            case 260: return 73;
            case 261: return 76;
            case 262: return 79;
            case 263: return 80;
            case 264: return 81;
            case 265: return 82;
            case 266: return 75;
            case 267: return 78;
            case 268: return 74;
            case 269: return 77;
            case 320: return 98;
            case 335: return 88;
            case 340: return 225;
            case 341: return 224;
            case 342: return 226;
            case 344: return 229;
            case 345: return 228;
            case 346: return 230;
            default: return 0;
        }
    }

    /** GLFW tus kodu icin tus basili mi: 1 / 0 (glfwGetKey ile ayni anlam). */
    public static int getKey(int glfwCode) {
        init();
        try {
            if (glfw) {
                long h = handle();
                return h != 0L ? ((Integer) glfwKey.invoke(null, h, glfwCode)) : 0;
            }
            int sc = toSdl(glfwCode);
            if (sc > 0 && keyDown1 != null) {
                return Boolean.TRUE.equals(keyDown1.invoke(null, sc)) ? 1 : 0;
            }
        } catch (Throwable t) {
            // okunamadi
        }
        return 0;
    }

    /** Fare dugmesi (0 = sol, 1 = sag): 1 / 0 (glfwGetMouseButton ile ayni anlam). */
    public static int getMouse(int button) {
        init();
        try {
            if (glfw) {
                long h = handle();
                return h != 0L ? ((Integer) glfwMouse.invoke(null, h, button)) : 0;
            }
            if (sdlMouse != null) {
                Object mask = sdlMouse.invoke(null, null, null);
                int bits = ((Number) mask).intValue();
                int sdlButton = button == 0 ? 1 : button == 1 ? 2 : 3;
                return (bits & (1 << (sdlButton - 1))) != 0 ? 1 : 0;
            }
            // SDL3'de SDLMouse yuklenememis: Minecraft'in kendi fare durumunu dene.
            try {
                Class<?> mc = cls("net.minecraft.class_310", "net.minecraft.client.Minecraft");
                Object inst = mc.getMethod(java.util.Arrays.asList(mc.getMethods()).stream().anyMatch(m -> m.getName().equals("getInstance")) ? "getInstance" : "method_1551").invoke(null);
                Object mouse = null;
                for (java.lang.reflect.Field f : mc.getDeclaredFields()) {
                    if (f.getName().equals("mouse") || f.getName().equals("field_2165")) {
                        f.setAccessible(true);
                        mouse = f.get(inst);
                        break;
                    }
                }
                if (mouse != null) {
                    Method pressed = null;
                    for (Method m : mouse.getClass().getMethods()) {
                        if (m.getName().equals("buttonPressed") || m.getName().equals("method_15983") || m.getName().equals("isButtonDown")) {
                            pressed = m;
                            break;
                        }
                    }
                    if (pressed != null) {
                        return Boolean.TRUE.equals(pressed.invoke(mouse, button)) ? 1 : 0;
                    }
                }
            } catch (Throwable t) {
                // okunamadi
            }
        } catch (Throwable t) {
            // okunamadi
        }
        return 0;
    }

    /**
     * Gercek fare tiklamasi gonderir (yalnizca GLFW'de; basariliysa true). SDL surumlerinde false doner,
     * cagiran taraf startAttack/startUseItem yoluna duser.
     */
    public static boolean injectClick(int button) {
        init();
        if (!glfw) {
            return false;
        }
        try {
            long h = handle();
            if (h == 0L) {
                return false;
            }
            Class<?> g = cls("org.lwjgl.glfw.GLFW");
            if (glfwSetCb == null) {
                for (Method m : g.getMethods()) {
                    if (m.getName().equals("glfwSetMouseButtonCallback") && m.getParameterCount() == 2
                        && m.getParameterTypes()[1].getSimpleName().equals("GLFWMouseButtonCallbackI")) {
                        glfwSetCb = m;
                    }
                }
            }
            Object cb = glfwSetCb.invoke(null, h, null);
            if (cb == null) {
                return false;
            }
            try {
                glfwSetCb.invoke(null, h, cb);
            } catch (Throwable t) {
                // geri yuklenemedi
            }
            Method inv = cb.getClass().getMethod("invoke", long.class, int.class, int.class, int.class);
            inv.invoke(cb, h, button, 1, 0);
            inv.invoke(cb, h, button, 0, 0);
            return true;
        } catch (Throwable t) {
            return false;
        }
    }
}
