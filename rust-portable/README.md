# Corbel Launcher Rust 3.0.0 · Windows x64

Bu dizin masaüstündeki Rust Portable kaynaklarını içerir. Üst dizindeki Tauri ve .NET önizlemesi ayrı bir derlemedir. Eski portable yamalarını yeniden uygulamayın.

## Kurulum

[Windows için Rust Setup](https://github.com/rivendeniz/Corbel-Launcher/releases/download/rust-portable-v3.0.0-preview.glass1/Corbel-Launcher-3.0.0-Rust-Setup.exe) dosyasını açın. **Kur → Son** adımlarından sonra **Corbel Launcher Rust** kısayolunu kullanın. Yönetici izni gerekmez. Uygulama kullanıcıya ait yerel Programs klasörüne kurulur. Mevcut Rust sürümüyle aynı profili kullanır. İki kopyayı aynı anda çalıştırmayın. Eski sürümün web klasörüne özel Firebase ayarları koyduysanız yeni kurulum bunları otomatik taşımaz.

Alternatif olarak ZIP dosyasını tamamen ayıklayıp **Uygulama-Rust → Corbel Launcher.exe** yolunu izleyin. [İki farklı ağda dünya paylaşımı](../together/ARKADAS.txt).

Kurucunun SHA-256 değerini aynı ön sürümdeki SHA256SUMS.txt dosyasından kontrol edin.

## Görünüm

**Otomatik · saat ve hava** seçeneği bilgisayarın saatine göre sabah, gündüz, gün batımı ve gece manzaralarını seçer. Şehir alanı isteğe bağlıdır. Şehir adını kaydettiğinizde [Open-Meteo](https://open-meteo.com/) üzerinden hava durumu alınır. Şehri silip kaydetmek sorguları durdurur. Hizmet yanıt vermezse yerel saat kullanılır. Elle seçim otomatik geçişi durdurur.

Minecraft panoramaları yalnızca yerel oyun önbelleğinde varsa görünür. Paket, oyun görsellerini içermez. Uygun görsel yoksa Corbel manzarası gösterilir.

## Corbel AI

Doğrulanmış Together hesabı olan oyuncu, Dünya paylaşımı düğmesinin üstündeki küçük maskota bastığında yalnızca Corbel AI sohbetini içeren ayrı bir sayfa açılır; Together paneli açılmaz. Alternatif olarak Together içindeki **✦ Corbel AI** düğmesi sohbeti panel içinde açar. Ayrı Cloudflare hesabı, API anahtarı, model indirmesi veya kurulum gerekmez. Resmi paket Corbel hizmeti üzerinden bağlanır. Model Google Gemma 4 26B A4B (`@cf/google/gemma-4-26b-a4b-it`) olup düşünme kapalıdır; yalnızca son yanıt gösterilir. Kota sınırları (oyuncu başına günde 20, toplamda günde 220 istek, 8 saniye bekleme ve 10.000 ücretsiz neuronun 2.000'ini diğer kullanımlara ayıran günlük 8.000 neuron Worker üst sınırı) dolduğunda sohbet güvenli biçimde durur; otomatik ücretli yedek yoktur. Yalnızca sohbetin son iletileri Cloudflare üzerinden modele gönderilir; şifre veya kişisel bilgi paylaşmayın. Sohbet geçmişi yalnızca panel belleğinde tutulur; sayfayı Kapat/ESC ile kapatmak, temizlemek, çıkış yapmak veya Together içindeki kutu/paneli kapatmak geçmişi siler ve sürmekte olan isteği iptal eder.

## Otomatik TURN (yalnız ev sahibi)

Bazı ağlarda doğrudan P2P bağlantısı kurulamaz. Ev sahibi, Xirsys Free hesabındaki `corbel` kanalının Dynamic ident/secret değerlerini bir kez Together → TURN ayarları ekranına girer; değerler Windows DPAPI ile bu bilgisayarda saklanır, misafir TURN ayarı yapmaz. Davet kabul edilince 180 saniyelik geçici TURN erişimi otomatik alınır. Varsayılan bağlantı yöntemi Otomatik'tir. Adım adım kurulum ve kota sınırları: [TURN.txt](../together/TURN.txt).

## Doğrulama sınırları

Yerel Firebase emülatörleri, doğrudan Firestore REST kuralları, iki Edge oturumu, sanal mikrofon ve Rust TCP yankı testi çalıştırıldı. Bu testler gerçek çok oyunculu kabul testi değildir. Gerçek iki farklı ağda/şehirde Minecraft oyunu, gerçek iki cihazda sesli arama, canlı Xirsys P2P/TURN aktarımı, davet, yeniden bağlanma ve mesajlaşma henüz doğrulanmadı. Windows WebView2 mikrofon izni, Microsoft hesabı girişi ve uzun süreli kota stresi de ayrıca sınanmalıdır.

## Kaynaktan doğrulama

Windows x64 üzerinde Rust MSVC, Visual Studio C++ Build Tools ve WebView2 gerekir. Bu sürüm Windows API, DPAPI ve WebView2 kullanır; Linux hedefi/derlemesi desteklenmez ve doğrulanmamıştır. Linux desteği için işletim sistemi süreç, anahtar saklama ve WebView katmanları taşınmalıdır.

1. Bu dizinden PowerShell ile `cargo test --locked --manifest-path src-tauri/Cargo.toml` çalıştırın.
2. Yayın derlemesinden önce yerel yolların çıkışa gömülmesini önleyin.

```powershell
$env:RUSTFLAGS = "--remap-path-prefix=$HOME=/build --remap-path-prefix=$PWD=/src"
cargo build --locked --release --manifest-path src-tauri/Cargo.toml
```

3. Boş bir `payload` klasörüne derlenen `src-tauri/target/release/corbel-desktop.exe` dosyasını `Corbel Launcher.exe` adıyla koyun. Bu dizindeki `web/together.js`, `web/together.css` ve `web/together-loader.js` güncel derlemeyi içermelidir; `mods` ve dağıtım için hazırlanmış ARKADAS.txt ile TURN.txt dosyalarını ekleyin. `web/together.local.json` yalnızca mevcut Together projesinin üç açık Firebase istemci alanını içermelidir. Yönetici bilgisi, hesap dosyası, test ayarı veya TURN sırrı eklemeyin.
4. Inno Setup 6 ile `ISCC.exe setup.iss` çalıştırın. Her yayın öncesinde içeriği karşılaştırın. Kurucu ve ZIP aynı dağıtım klasöründen oluşturulur.

Together kaynakları üst dizindeki `together` altında bulunur. Arayüzü yeniden derlediğinizde üst dizindeki `web/together.js` çıktısını bu dizindeki `web/together.js` ile de eşitleyin.

## Yerel Java tarif kitabı
Ana ekranda bir profil seç veya profilin sayfasını aç. Maskotta **Tarif kitabı · Yerel** bölümüne gir. Türkçe adla veya İngilizce eşya kimliğiyle ara. “Meşale nasıl yapılır?” gibi tarif soruları seçili profilin temel oyun arşivinden yanıtlanır. Yerel sorgular ve sonuçlar buluta gönderilmez. Eşleşme bulunmasa da AI kotan azalmaz. Diğer sohbetlerde kota geçerlidir.

Tariflerin okunabilmesi için seçilen sürümün indirilmiş olması gerekir. 1.8.9 gibi JSON tarifi içermeyen sürümlerde liste boş kalır. Eski sürümlerde bazı adlar İngilizce veya veri numarasıyla görünebilir. Özel oyun kuralları, modlar ve dünya veri paketleri değişiklik gösterebilir. Bir sürümün dosyası güncellendiyse launcher’ı yeniden aç.
