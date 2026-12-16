package com.riven.tag;

import java.lang.reflect.Constructor;
import java.lang.reflect.Method;
import net.minecraft.network.chat.Component;
import net.minecraft.network.chat.Style;
import net.minecraft.resources.Identifier;

/** Corbel rozeti metni - Style.withFont imzasi surume gore degistigi icin yansima kullanir. */
public final class Badge {
    private static boolean tried;
    private static Style style;

    private Badge() {
    }

    private static synchronized Style style() {
        if (tried) {
            return style;
        }
        tried = true;
        try {
            Identifier id = Identifier.fromNamespaceAndPath("riventag", "default");
            Method wf = null;
            for (Method m : Style.class.getMethods()) {
                if (m.getName().equals("withFont") && m.getParameterCount() == 1
                    && m.getReturnType() == Style.class) {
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
                        Constructor<?> k = c.getDeclaredConstructor(Identifier.class);
                        k.setAccessible(true);
                        arg = k.newInstance(id);
                        break;
                    } catch (Throwable t) {
                        // sonraki aday
                    }
                }
            }
            if (arg != null) {
                style = (Style) wf.invoke(Style.EMPTY, arg);
            }
        } catch (Throwable t) {
            style = null;
        }
        return style;
    }

    public static Component wrap(Component original) {
        Style st = style();
        if (st == null || original == null) {
            return null;
        }
        return Component.literal("\ue000\ue001 ").setStyle(st).append(original);
    }
}
