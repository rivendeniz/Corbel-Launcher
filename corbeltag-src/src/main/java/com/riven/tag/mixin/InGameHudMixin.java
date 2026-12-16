package com.riven.tag.mixin;

import com.riven.tag.hud.HudManager;
import net.minecraft.class_329;
import net.minecraft.class_332;
import net.minecraft.class_9779;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

@Mixin(value={class_329.class})
public abstract class InGameHudMixin {
    @Inject(method={"method_1753"}, at={@At(value="TAIL")}, require=0)
    private void riven$drawHud(class_332 context, class_9779 tickCounter, CallbackInfo ci) {
        try {
            HudManager.render(context);
        } catch (Throwable t) {
            // HUD hatasi oyunu cokertmesin
        }
    }
}
