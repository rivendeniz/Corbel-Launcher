package com.riven.tag.mixin;

import com.riven.tag.hud.WelcomeScreen;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.client.gui.screens.TitleScreen;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

@Mixin(value={TitleScreen.class})
public abstract class TitleScreenMixin {
    @Inject(method={"extractRenderState"}, at={@At(value="HEAD")}, require=0)
    private void corbel$welcome(GuiGraphicsExtractor context, int mouseX, int mouseY, float delta, CallbackInfo ci) {
        WelcomeScreen.maybeShow((Screen)(Object)this);
    }
}
