/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  net.fabricmc.api.ClientModInitializer
 */
package com.riven.tag;

import com.riven.tag.RivenTagConfig;
import com.riven.tag.hud.HudManager;
import net.fabricmc.api.ClientModInitializer;

public final class RivenTagClient
implements ClientModInitializer {
    public void onInitializeClient() {
        RivenTagConfig.reload();
        HudManager.load();
    }
}

