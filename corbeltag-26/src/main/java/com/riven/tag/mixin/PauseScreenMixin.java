package com.riven.tag.mixin;

import com.riven.tag.CoopBridge;
import com.riven.tag.hud.CoopInviteScreen;
import net.minecraft.client.gui.components.Button;
import net.minecraft.client.gui.screens.PauseScreen;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.network.chat.Component;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.Shadow;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

/**
 * Adds "Dünyayı Paylaş" and "Arkadaşlarını Davet Et" buttons to the Minecraft ESC menu
 * when playing in a singleplayer world.
 */
@Mixin(value = {PauseScreen.class})
public abstract class PauseScreenMixin extends Screen {
    @Shadow
    public abstract boolean showsPauseMenu();

    protected PauseScreenMixin(Component title) {
        super(title);
    }

    @Inject(method = {"init"}, at = {@At(value = "TAIL")}, require = 0)
    private void corbel$addCoopButtons(CallbackInfo ci) {
        if (!CoopBridge.isAvailable() || !this.showsPauseMenu() || this.minecraft == null || !this.minecraft.hasSingleplayerServer()) {
            return;
        }
        int cx = this.width / 2;
        int y = Math.min(this.height - 30, this.height / 4 + 148);
        String shareLabel = CoopBridge.isSharing() ? "Paylaşımı Durdur" : "Dünyayı Paylaş";

        this.addRenderableWidget(
            Button.builder(Component.literal(shareLabel), btn -> {
                CoopBridge.toggleShare(this.minecraft);
                this.minecraft.setScreen(new CoopInviteScreen(this));
            }).bounds(cx - 102, y, 98, 20).build()
        );

        this.addRenderableWidget(
            Button.builder(Component.literal("Arkadaşlarını Davet Et"), btn -> {
                this.minecraft.setScreen(new CoopInviteScreen(this));
            }).bounds(cx + 4, y, 128, 20).build()
        );
    }
}
