# Corbel Launcher (C# + C++)

Python sürümünün birebir yeniden yazımı. **Web arayüzü (web/) değişmedi**; yeni arka uç aynı `/api/...` sözleşmesini konuşur.

| Katman | Dil | İçerik |
|---|---|---|
| `app/` | C# (.NET 8) | HTTP sunucu + rotalar, pencere (Photino: WebView2 / WebKitGTK), Minecraft kurulum/başlatma, Microsoft girişi, Modrinth/CurseForge, skin, Discord RPC, FPS Boost, güncelleme |
| `core/` | C++17 | SHA-1, çevrimdışı UUID (MD5), PNG çözme/yazma + skin 64x32→64x64 + slim algılama, oyun sürecini başlatma/öldürme (satır satır log), dizin boyutu (P/Invoke ile çağrılır) |

Masaüstü sürümü **Windows (Setup.exe)** ve **Linux (.deb)** içindir.

## Derleme
Gerekenler: .NET 8 SDK, CMake, C++17 derleyici, zlib.
- Linux .deb: `packaging/deb/build-deb.sh 2.6.7 amd64`
- Windows: `.github/workflows/build.yml` (vcpkg zlib + Inno Setup) ya da elle: `cmake -S core -B build/core` → `dotnet publish app -r win-x64 --self-contained` → `packaging/installer.iss`
- GitHub'a `v2.6.7` etiketi gönderilince her iki paket de üretilir ve release'e eklenir.

## Güncel Durum ve Bilinen Eksikler
- Güncel proje sürümü `app/Corbel.csproj` içinde **2.6.7** (`CHANGELOG.md` şu an `2.5.7`'ye kadar belgelenmiştir).
- `mods/` içinde `corbeltag-1.21.x.jar`, `corbeltag-26.jar`, `corbeltag-26.2.jar` ve `corbeltag-26.3.jar` hazırdır; `26.4+` henüz desteklenmiyor.
- Modpack: Modrinth `.mrpack` ve CurseForge `manifest.json` paketleri Fabric / Forge olarak kurulabilir. Yayıncı indirme iznini kapattığı CurseForge mod dosyaları, kurulum özetinde elle indirme bağlantısıyla gösterilir. Quilt / NeoForge henüz desteklenmiyor.
- Resmi launcher oturumunu içe aktarma (`imported`) yok; Microsoft cihaz kodu/tarayıcı girişi + çevrimdışı mod desteklenir.
- Refresh token: Windows'ta DPAPI, Linux'ta `0600` izinli dosya (keyring entegrasyonu henüz yok).
- `app/` ve `core/` için otomatik birim testi projesi henüz eklenmedi.
