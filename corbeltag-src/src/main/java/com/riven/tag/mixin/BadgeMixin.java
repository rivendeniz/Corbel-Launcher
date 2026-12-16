package com.riven.tag.mixin;

import com.riven.tag.Badge;
import com.riven.tag.RivenTagConfig;
import net.minecraft.class_1297;
import net.minecraft.class_2561;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfoReturnable;

/** Entity.getDisplayName -> rozetli isim. 1.21 - 1.21.11 arasi tum surumlerde ayni imza. */
@Mixin(value={class_1297.class})
public abstract class BadgeMixin {
    @Inject(method={"method_5476"}, at={@At(value="RETURN")}, cancellable=true, require=0)
    private void riven$badge(CallbackInfoReturnable<class_2561> cir) {
        try {
            class_2561 original = cir.getReturnValue();
            if (original == null) {
                return;
            }
            class_1297 self = (class_1297) (Object) this;
            if (!RivenTagConfig.isBadged(self.method_5667())) {
                return;
            }
            class_2561 badged = Badge.wrap(original);
            if (badged != null) {
                cir.setReturnValue(badged);
            }
        } catch (Throwable t) {
            // rozet eklenemezse isim oldugu gibi kalir
        }
    }
}
