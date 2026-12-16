/*
 * Decompiled with CFR 0.152.
 */
package com.riven.tag.hud;

import com.riven.tag.hud.Extra;
import com.riven.tag.hud.HudModule;
import com.riven.tag.hud.More;
import com.riven.tag.hud.More2;
import com.riven.tag.hud.More3;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

public final class Extr2 {
    private Extr2() {
    }

    public static List<HudModule> build(Object[] objectArray) {
        ArrayList<HudModule> arrayList = new ArrayList<HudModule>(Extra.build(objectArray));
        for (HudModule hudModule : More.all()) {
            arrayList.add(hudModule);
        }
        for (HudModule hudModule : More2.all()) {
            arrayList.add(hudModule);
        }
        for (HudModule hudModule : More3.all()) {
            arrayList.add(hudModule);
        }
        return Collections.unmodifiableList(arrayList);
    }
}

