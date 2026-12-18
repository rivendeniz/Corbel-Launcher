#!/usr/bin/env python3
"""Intermediary adli 1.21.11 kaynagini Mojang adlarina cevirip ../corbeltag-26 projesi uretir.
Kullanim: python port26.py [mc26_surumu]   (varsayilan 26.1.2; 26.1.x / 26.2.x / 26.3.x). Internet gerekir.
26.3: GLFW yerine SDL3 (tus kodlari = SDL scancode); girdi com.riven.tag.Input uzerinden surumden bagimsiz okunur."""
import io, json, re, shutil, sys, zipfile, urllib.request
from pathlib import Path

SRC = Path(__file__).resolve().parent.parent
OUT = SRC.parent / "corbeltag-26"
OLD = "1.21.11"
# 26.1'de yeniden adlandirilanlar
CLASSES = {"GuiGraphics": "GuiGraphicsExtractor"}
METHODS = {
    "GuiGraphics": {"drawString": "text", "drawCenteredString": "centeredText", "renderItem": "item",
                    "renderItemDecorations": "itemDecorations", "renderOutline": "outline"},
    "Screen": {"render": "extractRenderState", "renderBackground": "extractBackground"},
    "Gui": {"render": "extractRenderState"},
    # render() ara adi Renderable arayuzunde tanimli: Screen override'lari da buradan cevrilir
    "Renderable": {"render": "extractRenderState"},
}

def get(url):
    return urllib.request.urlopen(url, timeout=60).read()

def mappings():
    man = json.loads(get("https://piston-meta.mojang.com/mc/game/version_manifest_v2.json"))
    ver = json.loads(get(next(v["url"] for v in man["versions"] if v["id"] == OLD)))
    moj = get(ver["downloads"]["client_mappings"]["url"]).decode()
    jar = get(f"https://maven.fabricmc.net/net/fabricmc/intermediary/{OLD}/intermediary-{OLD}-v2.jar")
    tiny = zipfile.ZipFile(io.BytesIO(jar)).read("mappings/mappings.tiny").decode()
    return moj, tiny

def compose(moj, tiny):
    classes = dict((m[1], m[2]) for m in re.finditer(r"^(\S+) -> (\S+):$", moj, re.M))  # mojang -> obf
    prim = dict(void="V", boolean="Z", byte="B", char="C", short="S", int="I", long="J", float="F", double="D")
    def desc(t):
        n = t.count("[]"); t = t.replace("[]", "")
        return "[" * n + (prim[t] if t in prim else "L" + classes.get(t, t).replace(".", "/") + ";")
    members, owner = {}, None
    for line in moj.splitlines():
        if line.startswith("#"):
            continue
        if not line.startswith(" "):
            owner = line.split(" -> ")
            moj_owner, obf_owner = owner[0], owner[1].rstrip(":").replace(".", "/")
            continue
        left, obf = line.strip().split(" -> ")
        typ, name = re.sub(r"^\d+:\d+:", "", left).split(" ", 1)
        name = name.split(":")[0]
        if "(" in name:
            name, args = name.split("(")
            d = "(" + "".join(desc(a) for a in args.rstrip(")").split(",") if a) + ")" + desc(typ)
        else:
            d = desc(typ)
        members[(obf_owner, obf, d)] = (moj_owner.split(".")[-1], name)
    full, names, obf_owner = {}, {}, None
    by_obf = {v.replace(".", "/"): k for k, v in classes.items()}
    for line in tiny.splitlines()[1:]:
        p = line.split("\t")
        if p[0] == "c":
            obf_owner, inter = p[1], p[2]
            real = by_obf.get(obf_owner)
            if real:
                simple = re.split(r"[.$]", real)[-1]
                new = CLASSES.get(simple, simple)
                full[inter.replace("/", ".").replace("$", ".")] = real.replace("$", ".").replace(simple, new) if simple in CLASSES else real.replace("$", ".")
                names[re.split(r"[/$]", inter)[-1]] = new
        elif len(p) >= 5 and p[1] in ("m", "f"):
            hit = members.get((obf_owner, p[3], p[2]))
            if hit:
                # Ayni intermediary ad (orn. method_25394) tum alt siniflarda tekrar eder.
                # Yeniden adlandirilan (Screen.render -> extractRenderState) KAZANIR;
                # aksi halde siniflarin sirasina gore rastgele "render" ile ezilirdi.
                ren = METHODS.get(hit[0], {}).get(hit[1])
                if ren:
                    names[p[4]] = ren
                else:
                    names.setdefault(p[4], hit[1])
    return full, names

def translate(text, full, names):
    text = re.sub(r"net\.minecraft\.class_\d+(?:[.$]class_\d+)*", lambda m: full.get(m[0].replace("$", "."), m[0]), text)
    return re.sub(r"\b(?:class|method|field|comp)_\d+\b", lambda m: names.get(m[0], m[0]), text)

def patch(name, text, target):
    """Ceviriden once (intermediary adlar uzerinde) surume ozel API degisiklikleri."""
    text = text.replace(".method_8532()", ".getDefaultClockTime()")
    if target.startswith(("26.2", "26.3")):
        # 26.2+: ekran Gui'ye, HUD ise yeni Hud sinifina tasindi
        mc = r"(\b\w+(?:\.method_1551\(\))?)"
        text = re.sub(mc + r"\.field_1690\.field_1842\b", r"\1.gui.hud.isHidden()", text)
        text = re.sub(mc + r"\.field_1755\b", r"\1.gui.screen()", text)
        text = re.sub(mc + r"\.method_1507\(", r"\1.gui.setScreen(", text)
        if name == "InGameHudMixin.java":
            text = text.replace("net.minecraft.class_329", "net.minecraft.client.gui.Hud").replace("class_329", "Hud")
    return text

def main():
    target = sys.argv[1] if len(sys.argv) > 1 else "26.1.2"
    if not target.startswith(("26.1", "26.2", "26.3")):
        sys.exit("Yalnizca 26.1.x, 26.2.x ve 26.3.x destekleniyor.")
    jar = "corbeltag-26.3" if target.startswith("26.3") else "corbeltag-26.2" if target.startswith("26.2") else "corbeltag-26"
    loom, loader = ("1.17-SNAPSHOT", "0.19.5") if target.startswith("26.3") else ("1.16-SNAPSHOT", "0.19.2")
    mcrange, fl = ((">=26.3- <26.4-", ">=0.19.5") if target.startswith("26.3") else (">=26.2- <26.3-", ">=0.16.0") if target.startswith("26.2") else (">=26.1- <26.2-", ">=0.16.0"))
    full, names = compose(*mappings())
    # Hizli dogrulama: kritik adlar dogru cevrildi mi? (yanlissa build bos yere calismasin)
    for k, v in {"method_25394": "extractRenderState", "method_1753": "extractRenderState",
                 "method_51433": "text", "class_332": "GuiGraphicsExtractor"}.items():
        if names.get(k) != v:
            sys.exit(f"Esleme hatasi: {k} -> {names.get(k)!r} (beklenen {v!r})")
    shutil.rmtree(OUT / "src", ignore_errors=True)
    shutil.copytree(SRC / "src", OUT / "src")
    left = set()
    for f in OUT.rglob("*"):
        if f.suffix in (".java", ".json"):
            t = translate(patch(f.name, f.read_text(encoding="utf-8"), target), full, names)
            if f.name == "fabric.mod.json":
                j = json.loads(t); j["depends"].update(minecraft=mcrange, fabricloader=fl, java=">=25"); t = json.dumps(j, indent=2, ensure_ascii=False)
            t = t.replace("JAVA_21", "JAVA_25")
            f.write_text(t, encoding="utf-8")
            left.update(re.findall(r"\b(?:class|method|field|comp)_\d+\b", t))
    (OUT / "settings.gradle").write_text('''pluginManagement { repositories { maven { url = "https://maven.fabricmc.net/" }; gradlePluginPortal() } }
rootProject.name = "corbeltag"
''')
    (OUT / "build.gradle").write_text(f'''plugins {{ id "net.fabricmc.fabric-loom" version "{loom}" }}
dependencies {{
    minecraft "com.mojang:minecraft:{target}"
    implementation "net.fabricmc:fabric-loader:{loader}"
}}
java {{ toolchain {{ languageVersion = JavaLanguageVersion.of(25) }} }}
tasks.withType(JavaCompile).configureEach {{ options.encoding = "UTF-8" }}
base {{ archivesName = "{jar}" }}
''')
    print("Hazir:", OUT, "| cevrilemeyen:", sorted(left) or "yok")

if __name__ == "__main__":
    main()
