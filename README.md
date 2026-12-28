# Corbel Launcher (C# + C++)

Corbel Launcher kaynak kodu [MIT Lisansı](LICENSE) ile sunulur. Üçüncü taraf bileşenlerin kendi lisansları geçerlidir.

Python sÃ¼rÃ¼mÃ¼nÃ¼n birebir yeniden yazÄ±mÄ±. **Web arayÃ¼zÃ¼ (web/) deÄŸiÅŸmedi**; yeni arka uÃ§ aynÄ± `/api/...` sÃ¶zleÅŸmesini konuÅŸur.

| Katman | Dil | Ä°Ã§erik |
|---|---|---|
| `app/` | C# (.NET 8) | HTTP sunucu + rotalar, pencere (Photino: WebView2 / WebKitGTK), Minecraft kurulum/baÅŸlatma, Microsoft giriÅŸi, Modrinth/CurseForge, skin, Discord RPC, FPS Boost, gÃ¼ncelleme |
| `core/` | C++17 | SHA-1, Ã§evrimdÄ±ÅŸÄ± UUID (MD5), PNG Ã§Ã¶zme/yazma + skin 64x32â†’64x64 + slim algÄ±lama, oyun sÃ¼recini baÅŸlatma/Ã¶ldÃ¼rme (satÄ±r satÄ±r log), dizin boyutu (P/Invoke ile Ã§aÄŸrÄ±lÄ±r) |

MasaÃ¼stÃ¼ sÃ¼rÃ¼mÃ¼ yalnÄ±zca **Windows (Setup.exe)** iÃ§indir.

## Derleme
Gerekenler: .NET 8 SDK, CMake, C++17 derleyici, zlib.
- Windows: `.github/workflows/build.yml` (vcpkg zlib + Inno Setup) ya da elle: `cmake -S core -B build/core` â†’ `dotnet publish app -r win-x64 --self-contained` â†’ `packaging/installer.iss`
- GitHub'a `v2.8.0` etiketi gönderilince Windows kurulum paketi üretilir ve release'e eklenir.

## Güncel Durum ve Bilinen Eksikler
- Güncel proje sürümü `app/Corbel.csproj` içinde **2.8.0** (`CHANGELOG.md` `2.8.0`'a kadar günceldir).
- Her instance baÅŸlatÄ±ldÄ±ÄŸÄ±nda donanÄ±m (CPU/GPU/RAM) otomatik algÄ±lanÄ±r ve en yÃ¼ksek FPS iÃ§in RAM, G1GC Java bayraklarÄ± ve `options.txt` ayarlarÄ± uygulanÄ±r (Windows'ta PowerShell sÃ¼reci baÅŸlatmadan doÄŸrudan KayÄ±t Defteri Ã¼zerinden okunur).
- Ä°lk aÃ§Ä±lÄ±ÅŸta bilgisayarÄ±n sistem dili kontrol edilir: TÃ¼rkÃ§e sistemlerde `tr` (ve oyunda `tr_tr`), diÄŸer dillerde `en` (ve oyunda `en_us`) otomatik seÃ§ilir.
- `mods/` iÃ§inde `corbeltag-1.21.x.jar`, `corbeltag-26.jar`, `corbeltag-26.2.jar` ve `corbeltag-26.3.jar` hazÄ±rdÄ±r; `26.4+` henÃ¼z desteklenmiyor.
- Modpack: Modrinth `.mrpack` ve CurseForge `manifest.json` paketleri Fabric / Forge olarak kurulabilir. YayÄ±ncÄ± indirme iznini kapattÄ±ÄŸÄ± CurseForge mod dosyalarÄ±, kurulum Ã¶zetinde elle indirme baÄŸlantÄ±sÄ±yla gÃ¶sterilir. Quilt / NeoForge henÃ¼z desteklenmiyor.
- Resmi launcher oturumunu iÃ§e aktarma (`imported`) yok; Microsoft cihaz kodu/tarayÄ±cÄ± giriÅŸi + Ã§evrimdÄ±ÅŸÄ± mod desteklenir.
- Refresh token Windows DPAPI ile ÅŸifrelenir.
- `app/` ve `core/` iÃ§in otomatik birim testi projesi henÃ¼z eklenmedi.
