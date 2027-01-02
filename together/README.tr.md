# Corbel Together • Firebase Spark kurulumu

Bu sürümde mevcut ayrı Together Spark projesini kullan. Proje zaten varsa aşağıdaki oluşturma adımlarını atla. Eski Realtime Database, oyuncu hesapları ve admin anahtarı değişmeden kalır. Aşağıdaki kurallar Cloud Firestore içindir. Eski projeye uygulama.

1. [Firebase Console](https://console.firebase.google.com/) → Create a project ile yeni proje aç. Spark planında kal. Analytics zorunlu değil.
2. Build → Authentication → Get started → Sign-in method → Email/Password → Enable → Save. Email link seçeneğini açman gerekmez. Settings → Password policy bölümünde en az 10 karakteri zorunlu tut.
3. Build → Firestore Database → Create database → Standard → (default) → yakın bir Avrupa bölgesi → Production mode. Test modunu seçme. Ücretli plan sorulursa dur.
4. Firestore Database → Rules ekranında bu klasördeki [firestore.rules](firestore.rules) dosyasının tamamını yalnız yeni projede yayımla. Başka bir geniş erişim kuralı ekleme. Realtime Database oluşturma.
5. Project settings → General → Your apps → Web (</>) → Register app. Hosting seçme. SDK yapılandırmasından yalnız apiKey, projectId ve appId alanlarını al. Aynı proje bilgilerini iki bilgisayarda kullan.
6. [Örnek dosyayı](together.example.json) kopyalayıp Uygulama-Rust/web/together.local.json olarak kaydet. Üç boş metni kendi değerlerinle değiştir. Uzantının .json.txt olmadığını kontrol et. Servis hesabı, özel anahtar, parola, GitHub veya Microsoft belirteci koyma. Dosyayı Git'e ekleme.
7. Launcher’ı kapatıp aç. Corbel Together → Kayıt ol ile iki farklı adreste ayrı hesap oluştur. E-postadaki bağlantıyı açıp Doğruladım düğmesine bas. Takma ad için A–Z, a–z, rakam ve alt çizgi kullan. Ad kalıcıdır ve benzersiz değildir. Karşı tarafı kodla doğrula.
8. B oyuncusu kodunu kopyalasın. A bu kodla istek göndersin. B önce reddetsin. A en az 30 saniye sonra tekrar göndersin. B kabul etsin. İki panelde de arkadaşlığı kontrol et. İsim ve kodla filtrele, çıkar ve tekrar giriş yaparak kontrol et. E-posta gelmezse spam klasörüne ve Authentication → Templates bölümüne bak.
9. Ortak bilgisayarda Çıkış yap düğmesini kullan. Panel kapalıyken davetler ve mesajlar için dinleme sürer. Güncel Rust sürümünde oturum Windows DPAPI ile saklanır ve panel açıldığında geri yüklenir. Çıkış yap yerel kaydı siler. Süresi dolan veya iptal edilen oturumlar yeniden giriş gerektirebilir. Minecraft hesabını değiştirirken sosyal hesabından ayrıca çık.

## Gizlilik ve sınırlar

Doğrulanmış üyeler kodla takma ad okuyabilir. İsteğe bağlı dizinde tam adla kod bulunabilir. Profil dizini listelenemez. İstek ve arkadaşlık kayıtlarını iki taraf görebilir. Sadece alıcı kabul edebilir. Gönderen başına 30 saniyede bir istek sınırı vardır. Bu kimlik Minecraft lisansını doğrulamaz. Durum varsayılan olarak gizlidir.

[Firestore ücretsiz kota](https://firebase.google.com/docs/firestore/quotas) 1 GiB veri, günde 50.000 okuma, 20.000 yazma ve 20.000 silme, ayda 10 GiB dış aktarım. Arkadaş başına oturum, mesaj ve okundu bilgisi dinlenir. Yeniden bağlantılar ek okuma oluşturabilir. [E-posta sınırları](https://firebase.google.com/docs/auth/limits) ayrıca geçerlidir. Usage ekranını izle.

## Geliştirici doğrulaması

Bu dizinde Node.js ve npm ile `npm ci`, `npm run build` ve `npm run build:check` çalıştır. `build`, aynı paketi `web/together.js` ve `rust-portable/web/together.js` hedeflerine yazar; iki çıktının özeti aynı olmalıdır. Firebase CLI ve Java kuruluysa PowerShell üzerinden yerel testleri çalıştır. Testler Firebase SDK akışlarının yanında doğrudan Firestore REST çağrılarıyla doğrulama, arkadaşlık, engelleme ve sohbet hız/yinelenme kurallarını da dener.

~~~powershell
$env:JAVA_TOOL_OPTIONS="-Duser.language=en -Duser.country=US"
firebase emulators:exec --project demo-corbel --only auth,firestore "npm test"
~~~

Testler yalnız 127.0.0.1 üzerindeki 9099 ve 8087 portlarına bağlanır. Üretim projesi gerekmez.

## Yerel Rust portable farkları

Güncel [Rust Portable kaynakları](https://github.com/rivendeniz/Corbel-Launcher/blob/tauri-3.0.0/rust-portable/README.md) aynı dalın ayrı klasöründedir. Kök dizin .NET servisli önizlemeyi içerir. native-portable.patch ayrı yerel Rust servisinin kaynak farkıdır. Önizlemeye uygulamayın. Yerel sürümde zaten uygulanmıştır. Uyumlu yerel kaynak için önce ortak web dosyalarını güncelleyin ve git apply --check ile kontrol edin.

Windows portable sürümünde Ctrl+Shift+A ile admin paneli açılır. Mevcut PIN ve Windows yönetici anahtarı korunur. Ayarlardaki otomatik sürüm denetimi varsayılan olarak kapalıdır. Açıldığında üç dakikada bir GitHub yayınlarını kontrol eder. Yeni, kararlı, SHA-256 bilgisi olan 3.x Corbel-Launcher-X.Y.Z-Rust-Portable.zip paketini bildirir. Yayın sayfasından indirme ve kurulum kullanıcıya aittir. Eski Setup.exe dosyaları otomatik çalıştırılmaz.

## Dünya paylaşımı ve arama

**Gerekli sürüm:** Windows Rust portable, Fabric 26.1.2, Java 25 ve güncel corbeltag-26.jar. Launcher Fabric oyununu başlatırken modu kopyalar. Önceden açılmış bir oyun ve launcher varsa kaydedip kapatın. İki bilgisayarda da aynı güncel sürümü ve aynı sosyal Firebase projesini kullanın. Kuralları önceki sürümden güncelliyorsanız yeni firestore.rules dosyasını yalnız Together için açılmış ayrı Firestore veritabanında yayımlayın.

1. İkiniz de launcher'da Corbel Together paneline giriş yapın. Arkadaşlık isteğini kabul edin. Aynı adı kullananlar olabilir, kodu kontrol edin. Paneli kapatabilirsiniz. Launcher açık ve oturum etkin kalmalı.
2. Ev sahibi, önce yedeklediği tek oyunculu dünyasını açsın. Normal LAN menüsünden paylaşım açmayın. ESC → Dünyayı Paylaş → Arkadaşlarını Davet Et ekranında arkadaşınızı seçin. Gerekirse Listeyi Yenile'ye basın. Launcher'daki eski deneysel paylaşım paneli farklı bir bağlantı yöntemidir.
3. Misafir, launcher'da Together · Yeni düğmesinden daveti 120 saniye içinde kabul etsin. Bağlantı kurulunca gösterilen 127.0.0.1 adresini port numarasıyla birlikte kopyalasın. Bu adres sadece misafirin kendi bilgisayarında çalışır.
4. Misafir aynı Minecraft sürümünde Çok Oyunculu → Doğrudan Bağlan ekranına bu adresi yapıştırsın. Gereken modlar aynı olmalı. Mevcut Minecraft hesap doğrulamasını değiştirmeyin.
5. Ev sahibi ESC → Paylaşımı Durdur ile bağlantıyı kesebilir. Together → Sonlandır da tüneli kapatır. Dünya değiştirilirse yeni davet gerekir. Eşleşme başına yeni çağrı için en az 10 saniye bekleyin.
6. Arkadaş satırındaki Mesaj ile yazışın. En son 50 mesaj gösterilir, önceki mesajlar otomatik silinmez. Çevrimdışı alıcı yeniden giriş yaptığında geçmiş yüklenir. Metinler Firestore'da açık metin olarak saklanır, uçtan uca şifreli değildir. Proje yöneticileri erişebilir. Mesaj başına 1500 karakter; aynı kişiye en az 1.2 saniye arayla, 15 saniyede en fazla 5 ve 30 saniyede en fazla 15 mesaj sınırı vardır. Aynı mesaj 30 saniye içinde yinelenemez. Hız, günlük/oturum kotası, engelleme ve arkadaşlık denetimleri Firestore kurallarında sunucu tarafında da zorunludur; istemci ayrıca görünmez karakter ve NFKC benzerlerini engeller. Engelleme arkadaşlığı da kaldırır.
7. Sesli ara öncesinde mikrofonu seçin. İki tarafın onayından sonra tarayıcı veya Windows mikrofon izni isteyebilir. Sessize al veya Sonlandır düğmesini kullanın. Panel kapalıyken de arama sürer. Tek seferde bir dünya bağlantısı veya bir sesli arama desteklenir. Sohbet ikisiyle de kullanılabilir.

### Bağlantı sınırları

WebRTC, STUN ve doğrudan şifreli bağlantı kullanılır. IP adresleri karşı tarafa ve bağlantı kurma hizmetine görünebilir. Firestore'da davet durumu ve SDP ağ bilgileri son oturum kaydında kalabilir. Oyun ve ses verisi Firestore'a yazılmaz. Port yönlendirmesi gerekmez. Simetrik NAT, CGNAT ve UDP kısıtları nedeniyle doğrudan yol bulunamayabilir. Bu durumda güvenlik duvarını kapatmayın.

Varsayılan STUN adresi stun:stun.l.google.com:19302. Otomatik TURN için ev sahibi, Xirsys Free hesabındaki `corbel` kanalının Dynamic ident/secret değerlerini bir kez TURN ayarlarına girer; değerler Windows DPAPI ile yalnız o bilgisayarda saklanır ve misafir ayar yapmaz. Davet kabul edilince 180 saniyelik geçici TURN erişimi otomatik alınır; ayrıntılar `TURN.txt` dosyasındadır. Yalnız yerel together.local.json içinde isteğe bağlı iceServers dizisine ek STUN/TURN sunucuları da eklenebilir; kalıcı sunucu sırrı koymayın. Xirsys Free 500 MB/ay geliştirme kotasıyla sınırlıdır; kota dolunca aktarma aylık yenilenmeye kadar durur. Ücretli plana geçmeyin.

### Test kapsamı

Edge üzerinde iki tarayıcı oturumu, yerel Firebase emülatörleri, sanal mikrofon ve Rust TCP yankı testi kullanıldı. Doğrudan Firestore REST çağrılarıyla doğrulama, arkadaşlık, engelleme ve sohbet hız/yinelenme kuralları sınandı. Gerçek iki ayrı internet hattında Minecraft oyunu, gerçek iki cihazda sesli arama, canlı Xirsys P2P/TURN aktarımı, davet, yeniden bağlanma ve mesajlaşma henüz denenmedi; yerel TCP yankı testi çok oyunculu kabul testi değildir. WebView2 mikrofon izinleri ve Xirsys kotası da ayrıca sınanmalı. Sunucu tarafı yinelenme denetimi trim ve büyük/küçük harf duyarsızdır; istemcideki NFKC veya görünmez karakter eşdeğerliği kurallarda birebir yeniden hesaplanamaz, ancak 1.2 saniye/5-15 saniye/15-30 saniye hız ve kota sınırları sunucuda zorunludur.

Yerel Rust kaynakları için world-portable.patch bir önceki native-portable.patch düzeyinden sonraki farktır. Güncel masaüstü kaynaklarına tekrar uygulamayın. GitHub önizlemesindeki .NET servisinde dünya köprüsü yoktur. Geliştirici testi için Rust cargo test --no-run çıktısındaki test EXE yolunu WORLD_TEST değişkenine, Playwright modülü yolunu PLAY değişkenine tanımlayın. Edge kurulu olmalı. Auth ve Firestore emülatörleri demo-corbel projesiyle çalışırken together dizininde node edge-test.cjs komutunu çalıştırın.


## Mevcut Spark projesinde güncelleme

1. Firebase Console → proje seçicisi → ayrı Together projesi → dişli → Project settings → General. Project ID ile web yapılandırmasındaki projectId değerini karşılaştır. Plan Spark olmalı. Hesap veya Realtime Database projesindeysen dur.
2. Build → Firestore Database → Rules. Mevcut metni yedekle. Bu klasördeki firestore.rules ile karşılaştır. Başka koleksiyonlar veya izinler varsa kuralları ezme. Yalnız bu sosyal şemayı kullanan projede, değişiklikleri onayladıktan sonra metni değiştir → Publish. Bu işlem otomatik yapılmadı.
3. General → Your apps → Web → SDK setup and configuration → Config. together.example.json kopyasına apiKey, projectId ve appId alanlarını yaz. Dosya Gezgini → Görünüm → Göster → Dosya adı uzantıları. İki PC'de Uygulama-Rust/web/together.local.json adıyla kaydet. Launcher'ı yeniden aç. Firestore → Usage ile tüketimi izle.
4. Adla bulunmayı aç seçeneği kalıcıdır. Aynı adı kullananlardan yalnız ilk kaydeden dizine girer. Adı ara tam eşleşme ister, büyük küçük harf fark etmez. Dizin listelenemez ancak isimler tahmin edilebilir. Kodu ayrıca doğrula. Engelleme arkadaşlığı ve yeni istekleri keser. Dizinden çıkmak için Adla bulunmayı kapat seç.
5. Durumu paylaş seçilirse iki dakikada bir ve dünya paylaşım durumu değişince güncelleme gönderilir. Yaklaşık üç dakika sonra eski durum arayüzde gizlenir. Bu süre sunucuda silme yapmaz. Durumu gizle kaydı siler. Her arkadaş için bir ek dinleyici vardır. Oyun durumu yalnız paylaşılan dünyayı gösterir.

## TURN maliyeti ve güven sınırı

Xirsys Free yalnız geliştirme ve test içindir; hesap başına 500 MB/ay kota vardır ve kota dolunca aktarma aylık yenilenmeye kadar durur. İlk 30 gün sonrasında tek test bölgesi kalır. Kart ekleme, otomatik bakiye yükleme veya ücretli plana geçme. Ev sahibinin Dynamic ident/secret değerlerini paylaşma; kalıcı anahtar yalnız Windows DPAPI ile yerel profilde saklanır. Geçici TURN kullanıcı adı ve parolası, SDP ile birlikte Firestore oturum teklifine yazılır; uçtan uca şifreli değildir ve arkadaş ile proje yöneticisi tarafından görülebilir. Bu paketle kişisel Xirsys anahtarı kullanılarak canlı TURN doğrulaması ve gerçek iki ağ testi henüz yapılmadı. [Xirsys fiyatlandırma](https://xirsys.com/pricing)

## İki ağda kabul testi

Bu kabul testleri bu sürümde henüz yapılmadı; sonuçları sizin tarafınızdan doğrulanmalıdır. Yerel TCP yankı testi çok oyunculu kabul testi değildir.

- A ev internetinde, B farklı operatörde olsun. İki ayrı lisans ve test dünyasıyla ARKADAS.txt adımlarını uygula. Önce reddet ve bağlantı adresi oluşmadığını kontrol et. Yeni daveti 120 saniye yanıtsız bırak. Süresi dolan davet kaybolmalı.
- Yeni daveti kabul et. İki tarafta Doğrudan P2P yazısını, dünyaya girişi ve karşılıklı blok değişikliklerini kontrol et. Misafirin ağını kısa süre kesip geri aç. WebRTC kısa kesintiyi atlatamazsa yeni davet ve yeni adres kullan. Paylaşımı durdurunca misafir ayrılmalı. Engellediğinde mesaj, yeni davet ve arkadaşlık isteği başarısız olmalı.
- Relay denemesini ancak Xirsys panelindeki kalan ücretsiz kota doğrulanmışsa ve geçici yetkili erişim varsa yap. İki tarafta TURN aktarması görünmeli. Aynı oyun testlerini tekrarla. Sadece STUN ile veya gösterge yokken relay başarılı sayılmaz. Sonucu tarih, ağ türleri, sürüm ve hata metniyle kaydet. IP, SDP veya kimlik bilgisi kaydetme.


## Corbel AI

Doğrulanmış Together hesabına sahip herkes Corbel AI sohbetini kullanabilir; oyuncunun Cloudflare hesabı, API anahtarı veya ek kurulum yapması gerekmez. Dünya paylaşımı düğmesinin üstündeki maskot, yalnızca Corbel AI sohbetinin bulunduğu ayrı bir sayfa açar; Together paneli açılmaz. Alternatif olarak Together içindeki **✦ Corbel AI** düğmesi sohbeti panel içinde açar.

- Kaynak sunucu `corbel-ai/` klasöründedir (Cloudflare Workers, Workers AI ve Durable Object günlük sayacı). Resmi launcher paketi yayındaki sunucuya bağlıdır.
- Yalnızca doğrulanmış e-posta ve parola ile açılmış Together hesapları kabul edilir. Firebase ID belirteci sunucuda doğrulanır; belirteç ve sohbet içeriği kaydedilmez.
- Model: `@cf/google/gemma-4-26b-a4b-it` (Google Gemma 4 26B A4B). Düşünme kapalı tutulur ve yalnızca son yanıt gösterilir. Sınırlar: oyuncu başına günde 20 model isteği, toplamda günde 220 istek, istekler arasında 8 saniye bekleme. Sunucu her istek için en kötü durum 34 neuron ayırır; başarılı yanıttan sonra gerçek giriş/çıkış kullanımıyla uzlaştırır. Worker günlük 8.000 neuron sert sınırını aşmaz ve 10.000 ücretsiz neuronun 2.000'ini diğer hesap kullanımı için ayırır. Başarısız, zaman aşımına uğrayan veya iptal edilen denemelerde ayrılan pay korunur. Kota veya model hatasında gün güvenli biçimde kapanır; otomatik ücretli yedek yoktur ve sohbet nedeni gösterilir.
- Gizlilik: bu sekmedeki sohbetin son mesajları yanıt için Cloudflare'a gider. Sohbet geçmişi yalnızca panel belleğinde tutulur. Sohbeti temizle, sayfayı Kapat veya ESC ile kapat, Çıkış yap ya da Together içindeki ✦ Corbel AI kutusunu kapat: geçmiş silinir ve sürmekte olan istek iptal edilir. Şifre ve kişisel bilgi yazmayın; yanıtlar hatalı olabilir.
- Sunucu tarafını güncellemek yayıncı görevidir; normal oyuncular `corbel-ai` klasörünü çalıştırmaz. `corbel-ai/Rehber.txt` yalnızca doğrulama ve yayıncı notlarını anlatır.

## Yerel Java tarif kitabı
Ana ekranda bir profil seç veya profilin sayfasını aç. Maskotta **Tarif kitabı · Yerel** bölümüne gir. Türkçe adla veya İngilizce eşya kimliğiyle ara. “Meşale nasıl yapılır?” gibi tarif soruları seçili profilin temel oyun arşivinden yanıtlanır. Yerel sorgular ve sonuçlar buluta gönderilmez. Eşleşme bulunmasa da AI kotan azalmaz. Diğer sohbetlerde kota geçerlidir.

Tariflerin okunabilmesi için seçilen sürümün indirilmiş olması gerekir. 1.8.9 gibi JSON tarifi içermeyen sürümlerde liste boş kalır. Eski sürümlerde bazı adlar İngilizce veya veri numarasıyla görünebilir. Özel oyun kuralları, modlar ve dünya veri paketleri değişiklik gösterebilir. Bir sürümün dosyası güncellendiyse launcher’ı yeniden aç.
