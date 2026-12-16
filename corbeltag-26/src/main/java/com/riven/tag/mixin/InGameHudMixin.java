package com.riven.tag.mixin;

import com.riven.tag.hud.HudManager;
import net.minecraft.client.gui.Gui;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.DeltaTracker;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

@Mixin(value={Gui.class})
public abstract class InGameHudMixin {
    @Inject(method={"extractRenderState"}, at={@At(value="TAIL")}, require=0)
    private void riven$drawHud(GuiGraphicsExtractor context, DeltaTracker tickCounter, CallbackInfo ci) {
        try {
            HudManager.render(context);
        } catch (Throwable t) {
            // HUD hatasi oyunu cokertmesin
        }
    }
}
