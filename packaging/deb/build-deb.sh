#!/bin/sh
# Kullanim: packaging/deb/build-deb.sh <surum> [amd64|arm64]   (repo kokunden calistir)
set -e
VER="${1:?surum gerekli}"; ARCH="${2:-amd64}"; RID=linux-x64; [ "$ARCH" = arm64 ] && RID=linux-arm64
OUT=build/deb; PKG="$OUT/corbel_${VER}_${ARCH}"; rm -rf "$PKG"; mkdir -p "$PKG/DEBIAN" "$PKG/opt/corbel" "$PKG/usr/bin" "$PKG/usr/share/applications" "$PKG/usr/share/pixmaps"
cmake -S core -B build/core -DCMAKE_BUILD_TYPE=Release && cmake --build build/core --config Release
dotnet publish app/Corbel.csproj -c Release -r "$RID" --self-contained true -p:PublishSingleFile=false -o "$PKG/opt/corbel"
cp build/core/libriven_core.so "$PKG/opt/corbel/"
cp riven.ico "$PKG/opt/corbel/riven.ico"
cat > "$PKG/usr/bin/corbel" <<'X'
#!/bin/sh
exec "/opt/corbel/Corbel Launcher" "$@"
X
chmod 755 "$PKG/usr/bin/corbel" "$PKG/opt/corbel/Corbel Launcher"
cat > "$PKG/usr/share/applications/corbel.desktop" <<X
[Desktop Entry]
Name=Corbel Launcher
Comment=Minecraft launcher
Exec=corbel
Icon=corbel
Terminal=false
Type=Application
Categories=Game;
X
cp web/favicon-512.png "$PKG/usr/share/pixmaps/corbel.png" 2>/dev/null || true
cat > "$PKG/DEBIAN/control" <<X
Package: corbel
Version: $VER
Architecture: $ARCH
Maintainer: Corbel Launcher <noreply@example.com>
Depends: libwebkit2gtk-4.1-0 | libwebkit2gtk-4.0-37, libgtk-3-0, zlib1g, libc6
Recommends: xdg-utils
Description: Corbel Launcher
 Instance'li, Modrinth entegrasyonlu Minecraft launcher (C# + C++).
X
dpkg-deb --build --root-owner-group "$PKG" "$OUT/Corbel-Launcher_${VER}_${ARCH}.deb"
echo "-> $OUT/Corbel-Launcher_${VER}_${ARCH}.deb"
