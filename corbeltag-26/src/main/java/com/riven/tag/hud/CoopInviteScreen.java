package com.riven.tag.hud;

import com.riven.tag.CoopBridge;
import java.util.List;
import net.minecraft.client.gui.GuiGraphicsExtractor;
import net.minecraft.client.gui.components.Button;
import net.minecraft.client.gui.screens.Screen;
import net.minecraft.network.chat.Component;

/**
 * In-game screen opened from the ESC PauseScreen "Arkadaşlarını Davet Et" button.
 */
public final class CoopInviteScreen extends Screen {
    private final Screen parent;

    public CoopInviteScreen(Screen parent) {
        super(Component.literal("Arkadaşlarını Davet Et"));
        this.parent = parent;
    }

    private boolean loaded;
    private boolean lastSharing;
    @Override
    public void tick() {
        super.tick();
        if (lastSharing != CoopBridge.isSharing()) this.rebuildWidgets();
    }
    private int page;
    @Override
    protected void init() {
        super.init();
        lastSharing = CoopBridge.isSharing();
        int cx = this.width / 2;
        int y = 56;

        this.addRenderableWidget(
            Button.builder(
                Component.literal(CoopBridge.isSharing() ? "Paylaşımı Durdur" : "Dünyayı Paylaş"),
                btn -> {
                    CoopBridge.toggleShare(this.minecraft);
                    this.rebuildWidgets();
                }
            ).bounds(cx - 100, y, 200, 20).build()
        );
        y += 28;

        List<CoopBridge.FriendEntry> friends = CoopBridge.getCachedFriends();
        int size = Math.max(1, (this.height - 148) / 24);
        int pages = Math.max(1, (friends.size() + size - 1) / size);
        page = Math.min(page, pages - 1);
        if (pages > 1) {
            this.addRenderableWidget(Button.builder(Component.literal("<"), b -> {
                page = (page + pages - 1) % pages; this.rebuildWidgets();
            }).bounds(cx - 130, 56, 24, 20).build());
            this.addRenderableWidget(Button.builder(Component.literal(">"), b -> {
                page = (page + 1) % pages; this.rebuildWidgets();
            }).bounds(cx + 106, 56, 24, 20).build());
        }
        friends = friends.subList(page * size, Math.min(friends.size(), (page + 1) * size));
        for (CoopBridge.FriendEntry f : friends) {

            String label = f.name() + " · " + f.uid().substring(0, Math.min(5, f.uid().length())) + " · Davet";
            this.addRenderableWidget(
                Button.builder(Component.literal(label), btn -> {
                    CoopBridge.inviteFriendAsync(f, () -> {
                        if (this.minecraft != null) {
                            this.minecraft.execute(this::rebuildWidgets);
                        }
                    });
                }).bounds(cx - 110, y, 220, 20).build()
            );
            y += 24;

        }

        this.addRenderableWidget(
            Button.builder(Component.literal("Listeyi Yenile"), btn ->
                CoopBridge.refreshFriendsAsync(() -> {
                    if (this.minecraft != null) {
                        this.minecraft.execute(this::rebuildWidgets);
                    }
                })
            ).bounds(cx - 100, this.height - 56, 98, 20).build()
        );

        this.addRenderableWidget(
            Button.builder(Component.literal("Geri"), btn -> {
                if (this.minecraft != null) {
                    this.minecraft.setScreen(this.parent);
                }
            }).bounds(cx + 2, this.height - 56, 98, 20).build()
        );

        if (loaded) return;
        loaded = true;
        CoopBridge.refreshFriendsAsync(() -> {
            if (this.minecraft != null && this.minecraft.screen == this) {
                this.minecraft.execute(this::rebuildWidgets);
            }
        });
    }

    @Override
    public void extractRenderState(GuiGraphicsExtractor context, int mouseX, int mouseY, float delta) {
        super.extractRenderState(context, mouseX, mouseY, delta);
        context.centeredText(this.font, this.title, this.width / 2, 18, 0xFFFFFFFF);
        context.centeredText(this.font, Component.literal(CoopBridge.getLastStatus()), this.width / 2, 34, 0xFF67E8F9);
        if (CoopBridge.getCachedFriends().isEmpty()) {
            context.centeredText(
                this.font,
                Component.literal("Henüz arkadaş yok. Launcher'dan arkadaş ekleyebilirsin."),
                this.width / 2,
                104,
                0xFF94A3B8
            );
        }
    }
}
