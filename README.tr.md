# Corbel Launcher 3.0.0 · Tauri önizlemesi

[Windows Rust Setup · ZIP gerekmez](https://github.com/rivendeniz/Corbel-Launcher/releases/download/rust-portable-v3.0.0-preview.glass1/Corbel-Launcher-3.0.0-Rust-Setup.exe) · [Rust kaynakları ve kurulum](https://github.com/rivendeniz/Corbel-Launcher/blob/tauri-3.0.0/rust-portable/README.md) · [Portable ZIP](https://github.com/rivendeniz/Corbel-Launcher/releases/download/rust-portable-v3.0.0-preview.glass1/Corbel-Launcher-3.0.0-Rust-Portable.zip) · [İki ayrı ağda oynama ve bağlantı testi](together/ARKADAS.txt)

Bu dal Windows için ayrı bir geliştirme sürümüdür. Kurulum, kısayollar ve `%USERPROFILE%\.corbel-tauri` profili 2.x sürümünden ayrıdır. Mevcut hesaplar ve instance’lar otomatik taşınmaz. Normal çalıştırmada Minecraft kütüphane önbelleği ortaktır. Aşağıdaki latest bağlantısı kararlı 2.x sürümüne gider.

[English](README.md) · [Windows için indir](https://github.com/rivendeniz/Corbel-Launcher/releases/latest) · [Code signing policy](CODE_SIGNING_POLICY.md) · [Gizlilik politikası](PRIVACY.md)

2.8.6 imzasızdır. Ayarlar > Görünüm ve dil > Otomatik güncelleme bölümünden güncellemeleri kapatabilirsiniz. Denetim ve indirme varsayılan olarak açıktır. GitHub üç dakikada bir denetlenir. Oyun kapalıyken güncelleme sessizce kurulur ve launcher yeniden açılır. İmzasız paketlerde resmi GitHub sürümüne ve SHA-256 özetine güvenilir. Discord etkinliği varsayılan olarak kapalıdır. Uzak durum paylaşımı varsayılan olarak açıktır. Özel sunucu yoksa Corbel Firebase kullanılır. Ayarlar > Görünüm ve dil > Uzak durum paylaşımı bölümünden kapatabilirsiniz. Paylaşımı kapatırsanız bu tercih korunur. Kurulum sırasında önceki paylaşım izinlerini de kapatabilirsiniz.

Corbel Launcher 2.8.1 ve sonraki sürümlerde aksi belirtilmedikçe [GNU GPL sürüm 3](LICENSE) (GPL-3.0-only) geçerlidir. 2.8.0 sürümünün [MIT bildirimi](LICENSE-MIT.txt) korunmuştur. CorbelTag modları MIT lisanslıdır. Üçüncü taraf bileşenlerin kendi lisansları geçerlidir.

[Kaynak kodu ve derleme dosyaları](https://github.com/rivendeniz/Corbel-Launcher) her sürümün etiketi altında bulunur. Yazılım garanti verilmeden sunulur.

Python sürümünün birebir yeniden yazımı. **Web arayüzü (web/) değişmedi**; yeni arka uç aynı `/api/...` sözleşmesini konuşur.

| Katman | Dil | İçerik |
|---|---|---|
| `src-tauri/` | Rust, Tauri 2 | WebView2 penceresi, pencere denetimleri, servis başlatma ve kapatma |
| `app/` | C# (.NET 8) | HTTP sunucu + rotalar, Minecraft kurulum/başlatma, Microsoft girişi, Modrinth/CurseForge, skin, Discord RPC, FPS Boost, güncelleme |
| `core/` | C++17 | SHA-1, çevrimdışı UUID (MD5), PNG çözme/yazma + skin 64x32→64x64 + slim algılama, oyun sürecini başlatma/öldürme (satır satır log), dizin boyutu (P/Invoke ile çağrılır) |

Masaüstü sürümü yalnızca **Windows (Setup.exe)** içindir.

## Önizlemenin kapsamı

| Alan | Bu daldaki durum |
| --- | --- |
| Windows | Rust/Tauri masaüstü arayüzü. Kaynaktan derleme adımları aşağıda. Kurmadan önce sürüm numarasını kontrol edin. |
| Yılbaşı | 1 Ocak 2027 İstanbul saatiyle gece yarısında sayaç kalıcı kutlamaya dönüşür. Diğer temalarda kutlama üst çubukta görünür. Sistem hareket tercihi dikkate alınır. Test için `node tests/newyear.cjs` çalıştırın. |
| Linux | Doğrulanmış paket yok. Bu sürüm Windows API, DPAPI ve WebView2 kullanır; Linux hedefi/derlemesi desteklenmez ve taşınmamıştır. |
| Corbel Together | Doğrulanmış e-posta, özel istekler ve arkadaş yönetimi. [Firebase Spark kurulumu](together/README.tr.md). Özel sohbet ve birebir WebRTC sesli arama. Deneysel Fabric 26.1.2 dünya paylaşımı ayrı Windows Rust portable derlemesini gerektirir. Bu önizlemenin servisinde Rust tüneli yoktur. |

Together ayrı bir Firebase projesi kullanır. Sosyal hesap Minecraft lisansını doğrulamaz. Oyun ve ses trafiğini Firestore üzerinden aktarmayın.

### Katkıda bulunma

Önizleme düzeltmelerini `tauri-3.0.0` dalına gönderin. Hatayı tekrarlama adımlarını, test edilen platformları ve sonuçları ekleyin. Profilleri, erişim bilgilerini, günlükleri ve derleme çıktılarını eklemeyin.

## Derleme
Windows x64 için Rust MSVC, WebView2, .NET 8 SDK, CMake, C++17, zlib ve Inno Setup 6 gerekir. [Derleme komutları](README.md) hem Tauri penceresini hem de oyun servisini derler.

`Corbel Launcher.exe` dosyasını servis ve web dosyalarıyla aynı klasörde tutun. Yazılabilir bir klasörde `--sandbox` ile başlatmak ayrı test profili ve Minecraft önbelleği kullanır. Test başlangıcında uzak paylaşım, Discord ve güncellemeler kapatılır.

## Güncel Durum ve Bilinen Eksikler
- Güncel proje sürümü `app/Corbel.csproj` içinde **2.8.6** (`CHANGELOG.md` `2.8.6`'a kadar günceldir).
- Her instance başlatıldığında donanım (CPU/GPU/RAM) otomatik algılanır ve en yüksek FPS için RAM, G1GC Java bayrakları ve `options.txt` ayarları uygulanır (Windows'ta PowerShell süreci başlatmadan doğrudan Kayıt Defteri üzerinden okunur).
- İlk açılışta bilgisayarın sistem dili kontrol edilir: Türkçe sistemlerde `tr` (ve oyunda `tr_tr`), diğer dillerde `en` (ve oyunda `en_us`) otomatik seçilir.
- `mods/` içinde `corbeltag-1.21.x.jar`, `corbeltag-26.jar`, `corbeltag-26.2.jar` ve `corbeltag-26.3.jar` hazırdır; `26.4+` henüz desteklenmiyor.
- Modpack: Modrinth `.mrpack` ve CurseForge `manifest.json` paketleri Fabric / Forge olarak kurulabilir. Yayıncı indirme iznini kapattığı CurseForge mod dosyaları, kurulum özetinde elle indirme bağlantısıyla gösterilir. Quilt / NeoForge henüz desteklenmiyor.
- Resmi launcher oturumunu içe aktarma (`imported`) yok; Microsoft cihaz kodu/tarayıcı girişi + çevrimdışı mod desteklenir.
- Refresh token Windows DPAPI ile şifrelenir.
- Windows üzerinde `dotnet run --project tests/Security -c Release` komutu anahtar saklama ve geçiş testlerini çalıştırır. Oyun başlatma ve C++ çekirdeği henüz bu testlere dahil değildir.

## Windows güvenliği

GitHub, CurseForge ve telemetri anahtarları ilk açılışta Windows DPAPI ile geçerli kullanıcı hesabına bağlanır. Eski ayar yedeklerinde açık anahtarlar kalabilir. Böyle bir yedek paylaşıldıysa ilgili anahtarları yenileyin.

GitHub Actions, `CERT_PFX_B64` ve `CERT_PASSWORD` depo sırları yapılandırıldığında uygulamayı, servisi, iki DLL dosyasını ve kurulum paketini imzalar. İmza, zaman damgası veya sertifika doğrulaması başarısız olursa işlem durur. İki değer de yoksa sürüm imzasız olarak belirtilir. SHA-256 dosya bütünlüğünü kontrol eder, yayıncı kimliğini doğrulamaz.

## Corbel Together (Rust Portable ön sürümü)

Arkadaşlık, mesajlaşma, sesli arama ve Minecraft dünya daveti bu dalda
`web/together.js` + `together/` altında yaşar; Firebase Authentication ve
Cloud Firestore (ayrı Together projesi, Spark) kullanılır. Kurulum kuralları
için `together/firestore.rules` ve `together/README.tr.md` dosyasına bakın.

- **Rust Portable paketi** (ZIP): Releases'taki ön sürüm varlığıdır. ZIP'i
  tamamen ayıklayın, `Corbel Launcher.exe`yi `web/` ve `mods/` klasörleriyle
  birlikte tutun. İçindeki `ARKADAS.txt` ve `TURN.txt` dosyaları düğme düğme
  kurulumu anlatır.
- **Otomatik TURN (yalnız ev sahibi)**: Ev sahibi Xirsys Free hesabındaki
  `corbel` kanalının Dynamic ident/secret değerlerini bir kez girer; değerler
  Windows DPAPI ile yalnız o bilgisayarda saklanır, asla dağıtılmaz. Davet
  kabul edilince 180 saniyelik geçici TURN erişimi alınır. Misafir TURN ayarı
  yapmaz. Bağlantı yöntemi varsayılanı **Otomatik**tur: doğrudan P2P adayları
  önce denenir, uzak TURN adayları yalnız doğrudan yol bulunamazsa yaklaşık
  4 saniye bekletilerek eklenir. Geliştirme kotasını kontrol edin. Kalan kota belirsizse testi durdurun. Ayrıntı: `together/TURN.txt`.
- **Rust Setup ve Portable ZIP** aynı Windows sürümünü içerir. Görünüm → Otomatik ile saat takibini açın. Şehir kaydederseniz Open-Meteo hava durumu da kullanılır. Elle seçilen fotoğraf veya manzara sabit kalır.
- **Together** oturumu Windows kullanıcı profilinde DPAPI ile saklanır. Ortak bilgisayarda Çıkış yap düğmesini kullanın.
- **Corbel AI (ön izleme)**: Doğrulanmış Together üyeleri ayrı Cloudflare hesabı veya API anahtarı girmeden AI sohbetini kullanır. Dünya paylaşımı düğmesinin üstündeki küçük maskota bastığınızda yalnızca Corbel AI sohbetinin bulunduğu ayrı bir sayfa açılır; Together paneli açılmaz. Alternatif olarak Together içindeki **✦ Corbel AI** düğmesini kullanabilirsiniz. Resmi paket projenin Cloudflare Worker sunucusuna bağlanır; model Google Gemma 4 26B A4B (`@cf/google/gemma-4-26b-a4b-it`) olup düşünme kapalıdır ve yalnızca son yanıt gösterilir. Yalnızca bu sohbetteki son iletiler yanıt üretmek için gönderilir. Oyuncu başına günde 20, toplamda günde 220 istek, istekler arasında 8 saniye bekleme ve günlük 8.000 neuron Worker üst sınırı (10.000 ücretsiz neuronun 2.000'i diğer hesap kullanımı için güvenlik payı) uygulanır. Sınıra gelince sohbet güvenli biçimde durur ve nedeni yazar. Sunucu sohbet metnini saklamaz; geçmiş yalnızca bellekte tutulur. Sayfayı Kapat veya ESC ile kapatmak, Sohbeti temizle'ye basmak, Çıkış yapmak ya da Together içindeki ✦ Corbel AI kutusunu veya Together panelini kapatmak geçmişi siler ve sürmekte olan isteği iptal eder. Şifre veya kişisel bilgi yazmayın; yanıtlar hatalı olabilir. Oyuncular için ek kurulum gerekmez. Ayrıntılar: `PRIVACY.md`, `corbel-ai/Rehber.txt`.
- **Doğrulanmış / doğrulanmamış**: Doğrulama, arkadaşlık, engelleme,
  mesajlaşma ve sohbet hız/yinelenme kuralları; yerel Firebase emülatörleri,
  doğrudan Firestore REST çağrıları, Edge üzerinde iki oturum, sanal mikrofon
  ve Rust TCP yankı testiyle sınandı. AI sayfası/panel içi AI açma-kapama,
  ESC, çıkış ve istek iptali emülatörde doğrulandı; AI canlı sunucuda
  yetkisiz erişim reddi, gerçek model yanıtı, gövde sınırı ve kota/soğuma
  yanıtıyla sınandı. Gerçek iki farklı ağda/şehirde Minecraft oyunu, gerçek
  iki cihazda sesli arama, canlı Xirsys P2P/TURN aktarımı, davet, yeniden
  bağlanma ve mesajlaşma; Microsoft hesabı girişi, Linux derlemesi ve uzun
  süreli Cloudflare ücretsiz kota stresi **henüz doğrulanmadı**. Yerel TCP
  yankı testi çok oyunculu kabul testi değildir. Bu nedenle sürüm **ön sürüm
  (prerelease)** olarak yayımlanır, stable olarak işaretlenmez.
- Aynı anda tek misafir veya tek sesli arama desteklenir. Özel mesajlar
  uçtan uca şifreli değildir. Ortak bilgisayarda çıkış düğmesini kullanın.
- Güvenlik: `web/together.local.json` içindeki Firebase *istemci* yapılandırması
  (apiKey/appId/projectId) herkese açık istemci bilgisidir; yönetici/servis
  hesabı anahtarı değildir ve asla paylaşılmaz. TURN anahtarları, parolalar ve
  oturum belirteçleri repoya veya paketlere konulmaz (bkz. `.gitignore`).

## Yerel Java tarif kitabı
Ana ekranda bir profil seç veya profilin sayfasını aç. Maskotta **Tarif kitabı · Yerel** bölümüne gir. Türkçe adla veya İngilizce eşya kimliğiyle ara. “Meşale nasıl yapılır?” gibi tarif soruları seçili profilin temel oyun arşivinden yanıtlanır. Yerel sorgular ve sonuçlar buluta gönderilmez. Eşleşme bulunmasa da AI kotan azalmaz. Diğer sohbetlerde kota geçerlidir.

Tariflerin okunabilmesi için seçilen sürümün indirilmiş olması gerekir. 1.8.9 gibi JSON tarifi içermeyen sürümlerde liste boş kalır. Eski sürümlerde bazı adlar İngilizce veya veri numarasıyla görünebilir. Özel oyun kuralları, modlar ve dünya veri paketleri değişiklik gösterebilir. Bir sürümün dosyası güncellendiyse launcher’ı yeniden aç.
