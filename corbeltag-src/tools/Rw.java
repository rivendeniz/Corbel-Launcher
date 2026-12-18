import java.nio.file.*;
import java.util.*;
import java.util.stream.*;
import jdk.internal.org.objectweb.asm.*;
import jdk.internal.org.objectweb.asm.tree.*;

public class Rw {
    public static void main(String[] a) throws Exception {
        int changed = 0, calls = 0, mixins = 0;
        try (Stream<Path> s = Files.walk(Paths.get(a[0]))) {
            for (Path p : (Iterable<Path>) s.filter(x -> x.toString().endsWith(".class"))::iterator) {
                if (p.getFileName().toString().equals("Compat.class")) continue;
                ClassNode cn = new ClassNode();
                new ClassReader(Files.readAllBytes(p)).accept(cn, 0);
                boolean ch = false;
                // @Mixin RetentionPolicy.CLASS'tir: RuntimeInvisibleAnnotations icinde durmali.
                // RuntimeVisibleAnnotations'a dusmusse Mixin "missing an @Mixin annotation" hatasiyla oyunu acmaz.
                if (cn.visibleAnnotations != null) {
                    List<AnnotationNode> keep = new ArrayList<>();
                    for (AnnotationNode an : cn.visibleAnnotations) {
                        if (an.desc.equals("Lorg/spongepowered/asm/mixin/Mixin;")) {
                            if (cn.invisibleAnnotations == null) cn.invisibleAnnotations = new ArrayList<>();
                            cn.invisibleAnnotations.add(an);
                            ch = true; mixins++;
                        } else keep.add(an);
                    }
                    cn.visibleAnnotations = keep.isEmpty() ? null : keep;
                }
                for (MethodNode mn : cn.methods) {
                    for (AbstractInsnNode in : mn.instructions) {
                        if (!(in instanceof MethodInsnNode mi) || !mi.owner.equals("net/minecraft/class_332")
                            || mi.getOpcode() != Opcodes.INVOKEVIRTUAL) continue;
                        String nn = null;
                        if (mi.name.equals("method_51433") && mi.desc.endsWith(")V")) nn = "text";
                        else if (mi.name.equals("method_25303") && mi.desc.endsWith(")V")) nn = "textShadow";
                        if (nn == null) continue;
                        mi.setOpcode(Opcodes.INVOKESTATIC);
                        mi.desc = "(Lnet/minecraft/class_332;" + mi.desc.substring(1);
                        mi.owner = "com/riven/tag/Compat";
                        mi.name = nn;
                        mi.itf = false;
                        ch = true; calls++;
                    }
                }
                if (ch) {
                    ClassWriter cw = new ClassWriter(0);
                    cn.accept(cw);
                    Files.write(p, cw.toByteArray());
                    changed++;
                }
            }
        }
        System.out.println("siniflar: " + changed + ", yeniden yonlendirilen cagri: " + calls + ", duzeltilen @Mixin: " + mixins);
    }
}
