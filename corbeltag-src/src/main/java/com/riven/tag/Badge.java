package com.riven.tag;

import java.lang.reflect.Constructor;
import java.lang.reflect.Method;
import net.minecraft.class_2561;
import net.minecraft.class_2583;
import net.minecraft.class_2960;

/** Corbel rozeti metni - Style.withFont imzasi surume gore degistigi icin yansima kullanir. */
public final class Badge {
    private static boolean tried;
    private static class_2583 style;

    private Badge() {
    }

    private static synchronized class_2583 style() {
        if (tried) {
            return style;
        }
        tried = true;
        try {
            class_2960 id = class_2960.method_60655("riventag", "default");
            Method wf = null;
            for (Method m : class_2583.class.getMethods()) {
                if (m.getName().equals("method_27704") && m.getParameterCount() == 1
                    && m.getReturnType() == class_2583.class) {
                    wf = m;
                    break;
                }
            }
            if (wf == null) {
                return null;
            }
            Class<?> p = wf.getParameterTypes()[0];
            Object arg = null;
            if (p.isInstance(id)) {
                arg = id;
            } else {
                for (Class<?> c : p.getDeclaredClasses()) {
                    if (!p.isAssignableFrom(c)) {
                        continue;
                    }
                    try {
                        Constructor<?> k = c.getDeclaredConstructor(class_2960.class);
                        k.setAccessible(true);
                        arg = k.newInstance(id);
                        break;
                    } catch (Throwable t) {
                        // sonraki aday
                    }
                }
            }
            if (arg != null) {
                style = (class_2583) wf.invoke(class_2583.field_24360, arg);
            }
        } catch (Throwable t) {
            style = null;
        }
        return style;
    }

    public static class_2561 wrap(class_2561 original) {
        class_2583 st = style();
        if (st == null || original == null) {
            return null;
        }
        return class_2561.method_43470("\ue000\ue001 ").method_10862(st).method_10852(original);
    }
}
