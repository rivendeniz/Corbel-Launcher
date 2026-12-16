package com.riven.tag.hud;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public final class Extr2 {
    private Extr2() {}

    public static List<HudModule> build(Object[] base) {
        List<HudModule> out = new ArrayList<>(Extra.build(base));
        for (HudModule m : More.all()) out.add(m);
        for (HudModule m : More2.all()) out.add(m);
        for (HudModule m : More3.all()) out.add(m);
        return Collections.unmodifiableList(out);
    }
}
