package com.riven.tag;

import java.lang.invoke.MethodHandle;
import java.lang.invoke.MethodHandles;
import java.lang.reflect.Method;
import net.minecraft.class_327;
import net.minecraft.class_332;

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
            for (Method m : class_332.class.getMethods()) {
                if (m.getName().equals("method_51433") && m.getParameterCount() == 6 && m.getParameterTypes()[1] == String.class) {
                    text = adapt(m);
                } else if (m.getName().equals("method_25303") && m.getParameterCount() == 5 && m.getParameterTypes()[1] == String.class) {
                    shadow = adapt(m);
                }
            }
        } catch (Throwable t) {
            // bulunamazsa yazi cizilmez, oyun cokmez
        }
    }

    /** drawText(font, yazi, x, y, renk, golge) - donus tipinden bagimsiz. */
    public static void text(class_332 g, class_327 f, String s, int x, int y, int color, boolean sh) {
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
    public static void textShadow(class_332 g, class_327 f, String s, int x, int y, int color) {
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
    public static boolean pushScale(class_332 g, float x, float y, float s) {
        try {
            Object m = g.method_51448();
            if (find(m, "pushMatrix", 0) != null) {
                call(m, "pushMatrix");
                call(m, "translate", x, y);
                call(m, "scale", s, s);
            } else {
                call(m, "method_22903");
                call(m, "method_46416", x, y, 0.0f);
                call(m, "method_22905", s, s, 1.0f);
            }
            return true;
        } catch (Throwable t) {
            popScale(g);
            return false;
        }
    }

    public static void popScale(class_332 g) {
        try {
            Object m = g.method_51448();
            if (find(m, "popMatrix", 0) != null) {
                call(m, "popMatrix");
            } else {
                call(m, "method_22909");
            }
        } catch (Throwable t) {
            // yok say
        }
    }
}
