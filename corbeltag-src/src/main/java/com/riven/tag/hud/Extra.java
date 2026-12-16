/*
 * Decompiled with CFR 0.152.
 * 
 * Could not load the following classes:
 *  net.minecraft.class_1799
 *  net.minecraft.class_310
 *  net.minecraft.class_746
 *  org.lwjgl.glfw.GLFW
 */
package com.riven.tag.hud;

import com.riven.tag.hud.AutoClicker;
import com.riven.tag.hud.HudManager;
import com.riven.tag.hud.HudModule;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;
import java.util.Locale;
import net.minecraft.class_1799;
import net.minecraft.class_310;
import net.minecraft.class_746;
import org.lwjgl.glfw.GLFW;

public final class Extra {
    private Extra() {
    }

    public static List<HudModule> build(Object[] objectArray) {
        ArrayList<HudModule> arrayList = new ArrayList<HudModule>();
        for (Object object : objectArray) {
            arrayList.add((HudModule)object);
        }
        arrayList.add(new Vitals());
        arrayList.add(new Direction());
        arrayList.add(new FrameStats());
        arrayList.add(new Clicks());
        arrayList.add(new Durability());
        arrayList.add(new AutoClick());
        return Collections.unmodifiableList(arrayList);
    }

    public static final class Vitals
    extends HudModule {
        public Vitals() {
            super("vitals", "Can ve A\u00e7l\u0131k", "Can ve a\u00e7l\u0131k de\u011ferin", false, 150, 6);
        }

        @Override
        protected List<String> lines(class_310 class_3102) {
            try {
                class_746 class_7462 = class_3102.field_1724;
                if (class_7462 == null) {
                    return List.of("Can: -");
                }
                float f = class_7462.method_6032();
                float f2 = class_7462.method_6063();
                int n = class_7462.method_7344().method_7586();
                return List.of(String.format(Locale.ROOT, "Can: %.1f / %.1f", Float.valueOf(f), Float.valueOf(f2)), "A\u00e7l\u0131k: " + n + " / 20");
            }
            catch (Throwable throwable) {
                return List.of("Can: ?");
            }
        }
    }

    public static final class Direction
    extends HudModule {
        private static final String[] N = new String[]{"G\u00fcney", "G\u00fcneybat\u0131", "Bat\u0131", "Kuzeybat\u0131", "Kuzey", "Kuzeydo\u011fu", "Do\u011fu", "G\u00fcneydo\u011fu"};

        public Direction() {
            super("direction", "Y\u00f6n Pusulas\u0131", "Bakt\u0131\u011f\u0131n y\u00f6n ve derece", false, 150, 24);
        }

        @Override
        protected List<String> lines(class_310 class_3102) {
            try {
                class_746 class_7462 = class_3102.field_1724;
                if (class_7462 == null) {
                    return List.of("Y\u00f6n: -");
                }
                float f = (class_7462.method_36454() % 360.0f + 360.0f) % 360.0f;
                int n = Math.round(f / 45.0f) % 8;
                return List.of("Y\u00f6n: " + N[n] + " (" + Math.round(f) + "\u00b0)");
            }
            catch (Throwable throwable) {
                return List.of("Y\u00f6n: ?");
            }
        }
    }

    public static final class FrameStats
    extends HudModule {
        private final ArrayDeque<long[]> s = new ArrayDeque();
        private long last;

        public FrameStats() {
            super("framestats", "FPS \u0130statistik", "Kare s\u00fcresi, son 5 sn min/ort/maks FPS", false, 150, 42);
        }

        @Override
        protected List<String> lines(class_310 class_3102) {
            try {
                long l = System.currentTimeMillis();
                int n = HudManager.fps();
                if (n > 0 && l - this.last >= 100L) {
                    this.last = l;
                    this.s.addLast(new long[]{l, n});
                }
                while (!this.s.isEmpty() && l - this.s.peekFirst()[0] > 5000L) {
                    this.s.removeFirst();
                }
                long l2 = Long.MAX_VALUE;
                long l3 = 0L;
                long l4 = 0L;
                for (long[] lArray : this.s) {
                    l2 = Math.min(l2, lArray[1]);
                    l3 = Math.max(l3, lArray[1]);
                    l4 += lArray[1];
                }
                if (this.s.isEmpty() || n <= 0) {
                    return List.of("Kare: - ms");
                }
                return List.of(String.format(Locale.ROOT, "Kare: %.1f ms", 1000.0 / (double)n), "Min " + l2 + "  Ort " + l4 / (long)this.s.size() + "  Maks " + l3);
            }
            catch (Throwable throwable) {
                return List.of("Kare: ?");
            }
        }
    }

    public static final class Clicks
    extends HudModule {
        private int l;
        private int r;
        private boolean pl;
        private boolean pr;

        public Clicks() {
            super("clicks", "T\u0131k Sayac\u0131", "Toplam sol/sa\u011f t\u0131k say\u0131s\u0131", false, 150, 60);
        }

        @Override
        protected List<String> lines(class_310 class_3102) {
            try {
                boolean bl;
                long l = class_3102.method_22683().method_4490();
                boolean bl2 = GLFW.glfwGetMouseButton((long)l, (int)0) == 1;
                boolean bl3 = bl = GLFW.glfwGetMouseButton((long)l, (int)1) == 1;
                if (class_3102.field_1755 == null) {
                    if (bl2 && !this.pl) {
                        ++this.l;
                    }
                    if (bl && !this.pr) {
                        ++this.r;
                    }
                }
                this.pl = bl2;
                this.pr = bl;
                return List.of("T\u0131k: Sol " + this.l + "  Sa\u011f " + this.r);
            }
            catch (Throwable throwable) {
                return List.of("T\u0131k: ?");
            }
        }
    }

    public static final class Durability
    extends HudModule {
        public Durability() {
            super("durability", "Dayan\u0131kl\u0131l\u0131k", "Elindeki e\u015fyan\u0131n kalan dayan\u0131kl\u0131l\u0131\u011f\u0131", false, 150, 78);
        }

        @Override
        protected List<String> lines(class_310 class_3102) {
            try {
                class_746 class_7462 = class_3102.field_1724;
                if (class_7462 == null) {
                    return List.of("Dayan\u0131kl\u0131l\u0131k: -");
                }
                class_1799 class_17992 = class_7462.method_6047();
                if (class_17992 == null || class_17992.method_7960() || !class_17992.method_7963()) {
                    return List.of("Dayan\u0131kl\u0131l\u0131k: -");
                }
                int n = class_17992.method_7936();
                return List.of("Dayan\u0131kl\u0131l\u0131k: " + (n - class_17992.method_7919()) + " / " + n);
            }
            catch (Throwable throwable) {
                return List.of("Dayan\u0131kl\u0131l\u0131k: ?");
            }
        }
    }

    public static final class AutoClick
    extends HudModule {
        public AutoClick() {
            super("autoclicker", "Auto Clicker", "Sol/sa\u011f t\u0131k, 40 CPS'e kadar (ayarlar men\u00fcde)", false, 150, 96);
            AutoClicker.mod = this;
        }

        @Override
        protected List<String> lines(class_310 class_3102) {
            return List.of(AutoClicker.status());
        }
    }
}

