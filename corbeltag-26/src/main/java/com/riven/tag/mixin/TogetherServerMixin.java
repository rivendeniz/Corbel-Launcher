package com.riven.tag.mixin;

import com.riven.tag.CoopBridge;
import java.net.InetAddress;
import java.net.UnknownHostException;
import net.minecraft.client.server.IntegratedServer;
import org.spongepowered.asm.mixin.Mixin;
import org.spongepowered.asm.mixin.injection.At;
import org.spongepowered.asm.mixin.injection.Inject;
import org.spongepowered.asm.mixin.injection.ModifyArg;
import org.spongepowered.asm.mixin.injection.callback.CallbackInfo;

@Mixin(IntegratedServer.class)
public abstract class TogetherServerMixin {
    @ModifyArg(method="publishServer", at=@At(value="INVOKE",
        target="Lnet/minecraft/server/network/ServerConnectionListener;startTcpServerListener(Ljava/net/InetAddress;I)V"),
        index=0, require=1)
    private InetAddress corbel$bind(InetAddress original) {
        if (!CoopBridge.localOnly()) return original;
        try { return InetAddress.getByAddress(new byte[]{127,0,0,1}); }
        catch (UnknownHostException e) { throw new IllegalStateException(e); }
    }

    @Inject(method="stopServer", at=@At("HEAD"), require=1)
    private void corbel$stop(CallbackInfo ci) {
        CoopBridge.stopped((IntegratedServer)(Object)this);
    }
}
