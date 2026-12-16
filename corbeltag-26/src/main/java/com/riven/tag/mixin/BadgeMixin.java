package com.riven.tag.mixin;

import com.riven.tag.Badge;
import com.riven.tag.RivenTagConfig;
import net.minecraft.world.entity.Entity;
import net.minecraft.network.chat.Component;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfoReturnable;

/** Entity.getDisplayName -> rozetli isim. 1.21 - 1.21.11 arasi tum surumlerde ayni imza. */
@Mixin(value={Entity.class})
public abstract class BadgeMixin {
    @Inject(method={"getDisplayName"}, at={@At(value="RETURN")}, cancellable=true, require=0)
    private void riven$badge(CallbackInfoReturnable<Component> cir) {
        try {
            Component original = cir.getReturnValue();
            if (original == null) {
                return;
            }
            Entity self = (Entity) (Object) this;
            if (!RivenTagConfig.isBadged(self.getUUID())) {
                return;
            }
            Component badged = Badge.wrap(original);
            if (badged != null) {
                cir.setReturnValue(badged);
            }
        } catch (Throwable t) {
            // rozet eklenemezse isim oldugu gibi kalir
        }
    }
}
