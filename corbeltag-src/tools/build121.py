#!/usr/bin/env python3
"""corbeltag-src (intermediary adli 1.21.x) kaynagini dogrudan derleyip corbeltag-1.21.x.jar uretir.
Gradle / Fabric Loom mapping sorunlarina takilmadan Mojang client.jar'i tiny-remapper ile
intermediary adlarina cevirir, javac --release 21 ile derler ve tools/Rw.java yamasini uygular.
"""
import json, os, shutil, subprocess, sys, urllib.request, zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC_JAVA = ROOT / "src" / "main" / "java"
SRC_RES = ROOT / "src" / "main" / "resources"
RW_JAVA = ROOT / "tools" / "Rw.java"
WORK = ROOT / "build" / "b121"
LIBS = WORK / "libs"
CLASSES = WORK / "classes"
RW_CLS = WORK / "rw"
OUT_DIR = ROOT / "build" / "out"
OUT_JAR = OUT_DIR / "corbeltag-1.21.x.jar"

MC_VER = "1.21.11"
FABRIC_MAVEN = "https://maven.fabricmc.net"
MOJANG_META = "https://piston-meta.mojang.com/mc/game/version_manifest_v2.json"

def dl(url: str, dst: Path):
    if dst.exists() and dst.stat().st_size > 0:
        return
    print(f"Indiriliyor: {dst.name}")
    req = urllib.request.Request(url, headers={"User-Agent": "CorbelBuilder/1.0"})
    with urllib.request.urlopen(req, timeout=120) as r:
        dst.write_bytes(r.read())

def run(cmd):
    print(">", " ".join(str(c) for c in cmd))
    subprocess.run([str(c) for c in cmd], check=True)

def main():
    for d in (LIBS, CLASSES, RW_CLS, OUT_DIR):
        d.mkdir(parents=True, exist_ok=True)
    if CLASSES.exists():
        shutil.rmtree(CLASSES)
        CLASSES.mkdir(parents=True, exist_ok=True)

    # 1) Mojang surum bilgisi -> client.jar ve gson kutuphanesi
    client_jar = LIBS / f"minecraft-{MC_VER}-client.jar"
    gson_jar = LIBS / "gson.jar"
    req = urllib.request.Request(MOJANG_META, headers={"User-Agent": "CorbelBuilder/1.0"})
    man = json.loads(urllib.request.urlopen(req, timeout=60).read())
    ver_url = next(v["url"] for v in man["versions"] if v["id"] == MC_VER)
    ver = json.loads(urllib.request.urlopen(urllib.request.Request(ver_url, headers={"User-Agent": "CorbelBuilder/1.0"}), timeout=60).read())
    dl(ver["downloads"]["client"]["url"], client_jar)

    for lib in ver.get("libraries", []):
        name = lib.get("name", "")
        art = lib.get("downloads", {}).get("artifact")
        if not art:
            continue
        if name.startswith("com.google.code.gson:gson:"):
            dl(art["url"], gson_jar)
        elif name.startswith("com.mojang:brigadier:"):
            dl(art["url"], LIBS / "brigadier.jar")
        elif name.startswith("org.joml:joml:"):
            dl(art["url"], LIBS / "joml.jar")

    # 2) Fabric / Mixin / tiny-remapper / intermediary
    fabric_jars = {
        "intermediary.jar": f"{FABRIC_MAVEN}/net/fabricmc/intermediary/{MC_VER}/intermediary-{MC_VER}-v2.jar",
        "tiny-remapper.jar": f"{FABRIC_MAVEN}/net/fabricmc/tiny-remapper/0.11.0/tiny-remapper-0.11.0-fat.jar",
        "fabric-loader.jar": f"{FABRIC_MAVEN}/net/fabricmc/fabric-loader/0.16.10/fabric-loader-0.16.10.jar",
        "sponge-mixin.jar": f"{FABRIC_MAVEN}/net/fabricmc/sponge-mixin/0.15.4+mixin.0.8.7/sponge-mixin-0.15.4+mixin.0.8.7.jar",
    }
    for name, url in fabric_jars.items():
        dl(url, LIBS / name)

    # 3) mappings.tiny cikar ve client.jar -> intermediary remap et
    tiny_file = WORK / "mappings.tiny"
    with zipfile.ZipFile(LIBS / "intermediary.jar") as zf:
        tiny_file.write_bytes(zf.read("mappings/mappings.tiny"))

    mc_inter = LIBS / f"minecraft-{MC_VER}-intermediary.jar"
    if not mc_inter.exists():
        run([
            "java", "-jar", LIBS / "tiny-remapper.jar",
            client_jar, mc_inter, tiny_file, "official", "intermediary",
            "--ignoreConflicts",
        ])

    # 4) Derle (javac --release 21)
    java_files = sorted(str(p) for p in SRC_JAVA.rglob("*.java"))
    if not java_files:
        sys.exit("Hata: derlenecek Java dosyasi bulunamadi.")
    sources_txt = WORK / "sources.txt"
    sources_txt.write_text("\n".join(java_files), encoding="utf-8")

    sep = ";" if os.name == "nt" else ":"
    cp_jars = [mc_inter, LIBS / "fabric-loader.jar", LIBS / "sponge-mixin.jar"]
    for extra in (gson_jar, LIBS / "brigadier.jar", LIBS / "joml.jar"):
        if extra.exists():
            cp_jars.append(extra)
    cp = sep.join(str(p) for p in cp_jars)
    run([
        "javac", "--release", "21", "-encoding", "UTF-8",
        "-proc:none",
        "-Xlint:none",
        "-cp", cp,
        "-d", CLASSES,
        f"@{sources_txt}",
    ])

    # 5) Rw.java ile @Mixin ve drawText yamasi
    asm_exports = [
        "--add-exports", "java.base/jdk.internal.org.objectweb.asm=ALL-UNNAMED",
        "--add-exports", "java.base/jdk.internal.org.objectweb.asm.tree=ALL-UNNAMED",
    ]
    run(["javac", *asm_exports, "-d", RW_CLS, RW_JAVA])
    run(["java", *asm_exports, "-cp", RW_CLS, "Rw", CLASSES])

    # 6) Kaynaklari kopyala ve JAR paketle
    if SRC_RES.exists():
        for item in SRC_RES.rglob("*"):
            if item.is_file():
                rel = item.relative_to(SRC_RES)
                dst = CLASSES / rel
                dst.parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(item, dst)

    if OUT_JAR.exists():
        OUT_JAR.unlink()
    run(["jar", "cf", OUT_JAR, "-C", CLASSES, "."])
    print("BASARILI:", OUT_JAR, f"({OUT_JAR.stat().st_size} bayt)")

if __name__ == "__main__":
    main()
