# Corbel Together • Firebase Spark kurulumu

Bu sürümde **ayrı ve boş** bir Firebase projesi kullan. Eski Realtime Database, oyuncu hesapları ve admin anahtarı değişmeden kalır. Aşağıdaki kurallar Cloud Firestore içindir. Eski projeye uygulama.

1. [Firebase Console](https://console.firebase.google.com/) → Create a project ile yeni proje aç. Spark planında kal. Analytics zorunlu değil.
2. Build → Authentication → Get started → Sign-in method → Email/Password → Enable → Save. Email link seçeneğini açman gerekmez. Settings → Password policy bölümünde en az 10 karakteri zorunlu tut.
3. Build → Firestore Database → Create database → Standard → (default) → yakın bir Avrupa bölgesi → Production mode. Test modunu seçme. Ücretli plan sorulursa dur.
4. Firestore Database → Rules ekranında bu klasördeki [firestore.rules](firestore.rules) dosyasının tamamını yalnız yeni projede yayımla. Başka bir geniş erişim kuralı ekleme. Realtime Database oluşturma.
5. Project settings → General → Your apps → Web (</>) → Register app. Hosting seçme. SDK yapılandırmasından yalnız apiKey, projectId ve appId alanlarını al. Aynı proje bilgilerini iki bilgisayarda kullan.
6. [Örnek dosyayı](together.example.json) kopyalayıp Uygulama-Rust/web/together.local.json olarak kaydet. Üç boş metni kendi değerlerinle değiştir. Uzantının .json.txt olmadığını kontrol et. Servis hesabı, özel anahtar, parola, GitHub veya Microsoft belirteci koyma. Dosyayı Git'e ekleme.
7. Launcher’ı kapatıp aç. Corbel Together → Kayıt ol ile iki farklı adreste ayrı hesap oluştur. E-postadaki bağlantıyı açıp Doğruladım düğmesine bas. Takma ad için A–Z, a–z, rakam ve alt çizgi kullan. Ad kalıcıdır ve benzersiz değildir. Karşı tarafı kodla doğrula.
8. B oyuncusu kodunu kopyalasın. A bu kodla istek göndersin. B önce reddetsin. A en az 30 saniye sonra tekrar göndersin. B kabul etsin. İki panelde de arkadaşlığı kontrol et. İsim ve kodla filtrele, çıkar ve tekrar giriş yaparak kontrol et. E-posta gelmezse spam klasörüne ve Authentication → Templates bölümüne bak.
9. Ortak bilgisayarda Çıkış yap düğmesini kullan. Paneli kapatmak dinleyiciyi durdurur. Oturum yalnız bellektedir. Launcher kapanınca tekrar giriş gerekir. Minecraft hesabını değiştirirken sosyal hesabından ayrıca çık.

## Gizlilik ve sınırlar

Doğrulanmış kullanıcılar yalnız tam kodla takma ad okuyabilir. Profil dizini listelenemez. İstek ve arkadaşlık kayıtlarını iki taraf görebilir. Sadece alıcı kabul edebilir. Gönderen başına 30 saniyede bir istek sınırı vardır. Bu kimlik Minecraft lisansını doğrulamaz. Dünya davetleriyle otomatik eşleştirme, sosyal çevrimiçi durum, sohbet ve ses bu sürüme dahil değil.

[Firestore ücretsiz kota](https://firebase.google.com/docs/firestore/quotas) 1 GiB veri, günde 50.000 okuma, 20.000 yazma ve 20.000 silme, ayda 10 GiB dış aktarım. Panel her açıldığında sorgu tekrar okuma yapabilir. [E-posta sınırları](https://firebase.google.com/docs/auth/limits) ayrıca geçerlidir. Usage ekranını izle.

## Geliştirici doğrulaması

Bu dizinde Node.js ve npm ile `npm ci` ve `npm run build` çalıştır. Çıktı web/together.js dosyasıdır. Firebase CLI ve Java kuruluysa PowerShell üzerinden yerel testleri çalıştır.

~~~powershell
$env:JAVA_TOOL_OPTIONS="-Duser.language=en -Duser.country=US"
firebase emulators:exec --project demo-corbel --only auth,firestore "npm test"
~~~

Testler yalnız 127.0.0.1 üzerindeki 9099 ve 8087 portlarına bağlanır. Üretim projesi gerekmez.

## Yerel Rust portable farkları

GitHub'daki tauri-3.0.0 dalı .NET servisli önizlemeyi içeriyor. native-portable.patch ayrı yerel Rust servisinin kaynak farkıdır. Önizlemeye uygulamayın. Yerel sürümde zaten uygulanmıştır. Uyumlu yerel kaynak için önce ortak web dosyalarını güncelleyin ve git apply --check ile kontrol edin.

Windows portable sürümünde Ctrl+Shift+A ile admin paneli açılır. Mevcut PIN ve Windows yönetici anahtarı korunur. Ayarlardaki otomatik sürüm denetimi varsayılan olarak kapalıdır. Açıldığında üç dakikada bir GitHub yayınlarını kontrol eder. Yeni, kararlı, SHA-256 bilgisi olan 3.x Corbel-Launcher-X.Y.Z-Rust-Portable.zip paketini bildirir. Yayın sayfasından indirme ve kurulum kullanıcıya aittir. Eski Setup.exe dosyaları otomatik çalıştırılmaz.
