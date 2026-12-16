package com.riven.tag.mixin;

import com.riven.tag.hud.WelcomeScreen;
import net.minecraft.class_332;
import net.minecraft.class_437;
import net.minecraft.class_442;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

@Mixin(value={class_442.class})
public abstract class TitleScreenMixin {
    @Inject(method={"method_25394"}, at={@At(value="HEAD")}, require=0)
    private void corbel$welcome(class_332 context, int mouseX, int mouseY, float delta, CallbackInfo ci) {
        WelcomeScreen.maybeShow((class_437)(Object)this);
    }
}
