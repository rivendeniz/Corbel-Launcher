# Corbel Launcher (eski adı Riven Launcher)

## 2.9.1
- Yönetici panelinde çevrimdışı veya 90 saniyedir güncellenmeyen kayıtlarda Minecraft Açık etiketi kaldırıldı.

## 2.9.0
- Yönetici paneli uzak durum gönderimindeki hataları gösterir. Başarılı gönderimden sonra uyarı kalkar.
- Çıkışta, devam eden gönderim tamamlandıktan sonra çevrimdışı durumu bildirilir.
- Durum gönderimi artık Microsoft oturumunu yenilemez.

## 2.8.6
- Yönetici paneli açıkken kullanıcı durumları 15 saniyede, GitHub indirme sayıları 5 dakikada bir yenilenir.
- Son kontrol saati gösterilir. Yenileme sırasında arama ve filtreler korunur.

## 2.8.5
- Yönetici paneli eski Firebase kayıtlarını ve 2.8.4 ile gelen şifreli kayıtları birlikte gösterir. Aynı cihaz ve kullanıcı adı için en güncel kayıt kullanılır.
- Bozuk şifreli kayıtlar atlanır. Yeni kayıtlar şifreli gönderilmeye devam eder.

## 2.8.4
- Yönetici paneli hesapları GitHub yanıtından bağımsız yükler. İndirme toplamına tüm sürümler dahildir.
- Uzak durum paylaşımı varsayılan olarak açıktır. Özel adres yoksa kayıtlar Corbel Firebase’e şifrelenerek gönderilir. Kurulumda veya ayarlarda kapatılabilir.
- Otomatik güncelleme açıkken kurulu Windows sürümü her 3 dakikada bir GitHub’ı denetler. Oyun kapalıyken güncellemeyi sessizce kurar ve launcher’ı yeniden açar. İmzasız sürümlerde resmi GitHub deposuna güvenilir.

## 2.8.3
- Yönetici paneli, kayıtlı sunucu adresi varken paylaşım kapalıysa adresi yeniden istemek yerine hangi ayarın kapalı olduğunu gösterir.
- Eksik adres, geçersiz HTTPS adresi, erişim reddi, bulunamayan sunucu yolu ve bağlantı hataları için ayrı açıklamalar eklendi.
- Ayarlardaki paylaşım kutusu “Uzak durum paylaşımı” olarak adlandırıldı. Bu düzeltme paylaşımı otomatik açmaz.

## 2.8.2
- Ayarlar > Görünüm ve dil > Otomatik güncelleme anahtarı eklendi. Varsayılan olarak açıktır. Kapatmak bekleyen kurulumu da iptal eder.
- Windows kurulumları başlangıçta ve saatte bir GitHub sürümlerini denetler. Yeni kararlı sürümün adresi, boyutu, SHA-256 değeri ve ürün bilgileri doğrulanır.
- Oyun kapalıyken launcher'dan çıkışta, yalnızca aynı güvenilir sertifikayla imzalanmış sürümler otomatik kurulur. İmzasız sürümlerde kurulum ekranı için onay gerekir.
- 2.8.1 ve öncesinden geçiş için bir kez Setup.exe çalıştırılmalıdır.

## 2.8.1
- Kurulumda gizlilik bildirimi ve paylaşımı kapatma seçeneği eklendi. Discord durum paylaşımı yeni profillerde kapalıdır.
- GitHub, CurseForge ve telemetri anahtarları Windows DPAPI ile korunur. Kayıtlı değerler ilk açılışta taşınır.
- Launcher GPL-3.0-only lisansına geçti. Önceki MIT bildirimi pakette korunuyor.
- Ayarlardan GitHub sürüm sayfası açılır. Launcher kurulum dosyası indirip çalıştırmaz.
- Uzak kullanıcı durumu paylaşımı varsayılan olarak kapalıdır. Etkinleştirmek için yönetici panelinden HTTPS adresi ve açık onay gerekir.

## 2.8.0
- Fortnite tarzı oyun içi lobi (`LobbyScreen`): Minecraft ana menüsü artık animasyonlu gökyüzü, diyagonal ışık huzmeleri, dönen neon platform, canlı blok karakter önizlemesi, mod seçici kartlar ve eğik sarı `OYNA!` butonu ile açılıyor.
- `DOLAP` sekmesi: 4 lobi teması (`Corbel Mor`, `Lobi Mavi`, `Gün Batımı`, `Gece Siber`), 4 karakter görünümü, pelerin ve elde tutulan eşya aç/kapat seçenekleri (`config/corbel-lobby.properties`).
- GitHub Actions (`build.yml`): `corbeltag-26.x` modlarına ek olarak `corbeltag-1.21.x.jar` derleme işi (`tag121`) eklendi; tüm modlar ve Windows `Setup.exe` birlikte paketleniyor.
- Yönetici paneli ve Firebase güvenliği (`app/Admin.cs`): Düz metin yönetici PIN'i kaldırılıp `PBKDF2-HMAC-SHA256` (100.000 iterasyon, salt + hash) ve sabit zamanlı doğrulama (`FixedTimeEquals`) eklendi; 5 hatalı denemeden sonra artan süreli kilitleme ve 12 saatlik oturum süresi getirildi. Varsayılan Firebase adresi kodda XOR+Base64 ile gizlendi ve `client_id` yol doğrulaması eklendi.
- Açılış ve kapanış animasyonları (`web/fixes.css`, `web/extras.js`): Pencere açılırken `0.38 sn` yumuşak giriş animasyonu ve **Kapat** düğmesiyle kapatırken `210 ms` kapanış animasyonu eklendi (`prefers-reduced-motion` uyumlu).
## 2.7.3
- Otomatik donanım FPS ayarı: her instance başlatıldığında henüz ayarlanmamışsa (`hw_tier`) CPU, GPU ve RAM otomatik algılanır; RAM, G1GC JVM bayrakları ve `options.txt` ayarları (`renderDistance`, `simulationDistance`, `maxFps`, `enableVsync:false`, `particles`, `mipmapLevels`, `entityShadows` vb.) en yüksek FPS için uygulanır.
- Antivirüs dostu donanım algılama: Windows'ta `powershell.exe -Command` alt süreci yerine CPU/GPU bilgisi doğrudan Kayıt Defteri'nden okunur.
- Otomatik sistem dili: ilk açılışta bilgisayarın dili Türkçe ise `tr` (`tr_tr`), diğer dillerde `en` (`en_us`) otomatik seçilir.
- FPS Boost düzeltmesi: atlanan mod mesajındaki sabit `1.21.11` metni artık instance'ın gerçek sürümünü gösterir.
- Çevrimdışı skin desteği ve isteğe bağlı kod imzalama (`signtool.exe`) eklendi.

## 2.5.7
- Düzeltme: `mods/corbeltag-1.21.x.jar` içindeki üç mixin sınıfında (`InGameHudMixin`, `TitleScreenMixin`, `BadgeMixin`) `@Mixin` açıklaması yanlış yerde (`RuntimeVisibleAnnotations`) duruyordu; Mixin yalnızca `RuntimeInvisibleAnnotations` içinde aradığı için 1.21.11'de oyun "Mixin transformation of net.minecraft.client.main.Main failed / missing an @Mixin annotation" hatasıyla açılmıyordu. Jar düzeltildi; `corbeltag-src/tools/Rw.java` bu durumu derleme sırasında otomatik onaracak şekilde güncellendi.
- Düzeltme (26.1 / 26.2): `corbeltag-src` dekompile çıktısı olduğu için derlenmiyordu; GitHub Actions `tag26` işi `AutoClicker.java:88-100` (`try (Object ...)`), `More2.java:211` (ulaşılamayan `break`) ve `More2.java:740` (`List.of(Object)` tür hatası) yüzünden başarısız olup `corbeltag-26.jar` / `corbeltag-26.2.jar` üretemiyordu. Üçü de `corbeltag-src` ve `corbeltag-26` içinde düzeltildi (davranış değişmedi).
- Minecraft 26.3 desteği: 26.3 GLFW yerine SDL3 kullandığı için (tuş kodları SDL scancode) tüm doğrudan GLFW çağrıları yeni `com.riven.tag.Input` sınıfına taşındı. Bu sınıf yansımayla çalışır: GLFW varsa GLFW, yoksa `InputConstants.isKeyDown(int)` + SDL fare durumu kullanır; GLFW tuş kodlarını SDL scancode'larına çevirir. Auto Clicker'ın GLFW tıklama taklidi SDL'de devre dışı kalıp `startAttack/startUseItem` yoluna düşer. `port26.py`, GitHub Actions (`corbeltag-26.3.jar`, Loom 1.17, Loader 0.19.5) ve launcher (`TagJarName`) 26.3 için güncellendi.
- Corbel Tag kopyalama: sürüm adı `26.3-rc1`, `1.21.11-pre3`, `26.2-snapshot-4` gibi ön sürümler olsa bile artık başındaki sürüme (1.21 / 26.1 / 26.2 / 26.3) göre doğru jar bulunur ve her Fabric instance'ın `mods` klasörüne kopyalanır (oluştururken, ayarları değiştirirken, oyun açılırken ve launcher başlarken). Forge instance'larına Fabric modu artık konmaz, varsa eski kopya silinir.

## 2.5.6
- Giriş ekranı: arka plan indigo-mor-gül aurora + yıldız tozu ile yenilendi; "Corbel" yazısı harfleri hafif iç içe, degrade ve ince kenarlı olarak yeniden tasarlandı. Vurgu rengi yeşil seçilse bile giriş ekranı yeşile dönmez (`web/login-corbel.css`).
- Corbel Tag 1.7.0: mod menüsü yeniden tasarlandı. Başlık "Corbel"; daha büyük, hafif şeffaf pencere; Lunar tarzı aşağı kaydırılabilir kart listesi (tekerlek, ok/PageUp/PageDown tuşları, kaydırma çubuğu); sekmeler (Tümü/Açık/Performans/Savaş/Dünya). Bir karta sağ tıklayınca modülün ayarları ayrı sayfada açılır (sol üstte Geri düğmesi): açma/kapama, önizleme, seçenekler, renk, arka plan + opaklık, yazı gölgesi, konum. 12 yeni gösterge (Java Sürümü, İşletim Sistemi, CPU Çekirdeği, İş Parçacığı, Oyun Açık Süresi, Bellek Kullanımı, Ayrılan Bellek, Yılbaşına Kalan, Yılın Günü, Blok Konumu, Bakış Açısı, Merkeze Uzaklık); toplam 56 modül. Kaynaklar `mods-src/` klasöründe.

## 2.5.5
- Oyun ana ekranı teması yenilendi: yeşil tonlar kaldırıldı (panoramalar lavanta/indigo, butonlar indigo-mor), yeni 'Corbel' logosu (harfler hafif iç içe, degrade + parıltı), mor 'LAUNCHER' rozeti.
- FPS BOOST sadeleştirildi: 40 hazır mod + 60 otomatik bulunan mod yerine yalnızca en çok FPS kazandıran 10 mod kurulur (Fabric API, Sodium, Lithium, FerriteCore, ModernFix, Entity Culling, ImmediatelyFast, More Culling, ScalableLux, Dynamic FPS). Ek mod araması kapatıldı; kurulum çok daha hızlı ve hafif.
- Oyun içi Sağ Shift mod menüsü baştan tasarlandı (Corbel Tag 1.4.0): sabit ortalanmış pencere (Auto Clicker menüden çıkarıldı), sekmeler (Tümü/Performans/Savaş/Dünya), kartlı modül ızgarası, animasyonlu aç/kapa anahtarları, renk paleti, opaklık kaydırıcısı ve "Konum düzenle" modu (pencere gizlenir, göstergeleri istediğin yere sürüklersin).
- Oyun içi tema (CorbelUI) düzeltildi: Minecraft 1.21.9+ eski pack.mcmeta biçimini "bozuk" sayıp paketi hiç yüklemiyordu; artık sürüme göre min_format/max_format yazılıyor. Her açılışta paket yeniden kurulup açık hâle getiriliyor, "uyumsuz paketler" listesinden çıkarılıyor ve oyun dili ilk seferde Türkçe yapılıyor (sonra seçimine dokunulmaz).
- Yeni görünüm: ana ekranda CORBEL logosu (zümrüt-turkuaz-mor degrade), renkli degrade butonlar (normal / üzerine gelince / pasif), uyumlu renk ayarlı gündüz-gece arka planı ve genişletilmiş Türkçe splash yazıları.
- Corbel Tag 1.5.0: 12 yeni gösterge modülü (Tarih, Yükseklik, Nether Koordinatı, Chunk Konumu, Mesafe Sayacı, Gün Sayacı, Ay Fazı, Gece/Gündüz, Eşya Adedi, FPS Grafiği, Sistem Bilgisi, Hız km/sa); toplam 30 modül. Mod, her 1.21.11 instance'a (Forge hariç) oyun açılırken otomatik kurulur ve güncel sürümle değiştirilir.
- Corbel Tag 1.6.0: 14 yeni modül daha, toplam 44. Görüş: Fullbright (karanlıkta tam aydınlık), Yakınlaştırma (C tuşu). Savaş: Düşük Can, Açlık ve Zırh Kırılma uyarıları, Zırh Özeti, Koşma/Eğilme durumu, Savaş Paneli (FPS+Ping+CPS tek satır). Performans: FPS Düşük %1, Kare Süresi Grafiği, Bellek Grafiği, Çöp Toplama (GC), CPU Yükü, Grafik Ayarları. FPS BOOST orta seviyede de hızlı grafik moduna geçer.

## 2.5.4
- İsim düzeltmesi: launcher içinde ve açılış/giriş ekranlarında "Corbel" yerine "Corbel Launcher" yazıyor; exe adı "Corbel Launcher.exe" oldu (kurucu, kısayollar ve .deb paketi de buna göre güncellendi). Minecraft içindeki resource pack'ler ve Corbel Tag modu "Corbel" olarak kaldı.

## 2.5.3
- FPS BOOST: hazır liste 24'ten 40'a çıkarıldı ve ayrıca Modrinth'te 1.21.11 + Fabric için "optimization" kategorisindeki en çok indirilen istemci modları (en fazla 60 tane) otomatik bulunup kuruluyor; çizim motorunu değiştiren/çakışan modlar (Iris, Canvas, VulkanMod vb.) hariç tutulur (Alternate Current, Very Many Players, Bobby, Ixeris, Indium, DashLoader, Exordium, Mod Menu, spark vb.). Seçilen sürüm için çıkmamış modlar hata vermeden "atlandı" olur; kurulabilen kadarı kurulur.

## 2.5.2
- Yeni logo: koyu zemin üzerinde açık altıgen "C" halkası ve ortada zümrüt küp (`web/logo.svg`, favicon'lar, `riven.ico`, tüm yılbaşı logo varyantları yeniden üretildi).
- Yılbaşı sayacı havai fişeği: ses baştan yazıldı (ortak sıkıştırıcı + yankı, tıklamasız yumuşak atak, paylaşılan gürültü tamponu, aynı anda en fazla 6 patlama sesi, yükseklikle gecikmeli patlama sesi); animasyon: renk paletleri, yeni "çift renk" patlaması, yoğun anda parçacık azaltma, art arda tıklamada roket sınırı.

## 2.5.1
- Yılbaşı logosu: şapka yeniden çizildi ve logonun sol üst köşesine oturacak şekilde konumlandırıldı (`tools/gen_ny_logos.py hat`).
- Yılbaşı sayacı artık gerçekten geriye sayar (gün + saat:dakika:saniye, saniyede bir güncellenir); sayaca tıklayınca sesli, gerçekçi havai fişek gösterisi (iz bırakan roketler, parlayan kıvılcımlar, ışık patlaması, 5 farklı patlama türü).
- Üst çubuğa FPS butonunun yanına sürüm etiketi eklendi.
- FPS butonu animasyon hatası giderildi (ışık süpürmesi buton dışına taşıyordu; modal satırları her 0,8 sn'de yeniden çizilip titriyordu; art arda tıklamada birden çok pencere açılıyordu).
- FPS BOOST: 11 yerine 24 FPS modu (Sodium, Lithium, C2ME, ScalableLux, Noisium, ModernFix, ImmediatelyFast, Entity Culling, ...). 1.21.11 için sürümü olmayan mod hata değil "atlandı" olur.
- FPS BOOST: bilgisayarın donanımı (işlemci, ekran kartı, RAM) okunur; instance'a donanıma göre RAM + Java (G1) bayrakları ve oyun içi ayarlar (render/simülasyon mesafesi, parçacık, mipmap, bulut, grafik modu...) yazılır.
- Oyun içi resource pack düzeltildi: dosyalar zip'in köküne konduğu için Minecraft hiçbirini tanımıyordu; artık gerçek `assets/minecraft/...` yollarına eşlenir (panorama, logo, butonlar, menü zemini, splash).

## 2.5.0
- Uygulama adı **Corbel** oldu: pencere, kurulum, kısayollar, .deb paketi, giriş/karşılama ekranı. "LAUNCHER" yazısı kaldırıldı.
- Yılbaşı logoları (şapka, kurdele, kardan adam, çam, yıldız) yeni logoyla yeniden üretildi (`tools/gen_ny_logos.py`).
- Yeni logo: sıvı cam (liquid glass) "C" işareti ve zümrüt Minecraft küpü (`web/logo.svg`, favicon'lar, `riven.ico`, kurulum sihirbazı görselleri).
- Arka plan: baştan Minecraft sahnesi (`web/mcscene.js`, `web/mcbg.css`): piksel gece gökyüzü, yıldızlar, kare ay, bloklu bulutlar, paralaks dağ/orman/çimen-toprak-taş katmanları (kömür, demir, altın, elmas cevheri), havada süzülen çimen/elmas/cam/parlaktaş/TNT blokları ve ateş böcekleri. 120 FPS hedefi (ekran yenileme hızıyla sınırlı), sekme gizliyken durur, "hareketi azalt" ayarına uyar. Piksel nebula, göller (suda parıltı), dağ zirvelerinde kar, ufukta sis ve ara sıra kayan yıldız eklendi; Yılbaşı temasında dünya karlı olur (ladin ormanı, karlı çimen blokları, buz göller).
- Oyun içi resource pack: yeni CORBEL başlığı (1.19.3+ ve 1.14-1.19.2), "LAUNCHER" rozeti kaldırıldı (`edition.png` boş), yeni butonlar/yazı kutusu/kaydırıcı/menü zeminleri, yeniden üretilen gündüz ve gece panoramaları.
- Riven Tag modu **Corbel Tag** oldu (`mods/corbeltag-1.21.11.jar`): yeni rozet logosu, yeni arkadaş simgesi, mod menüsü başlığı. Eski `riventag-*.jar` ve `RivenUI.zip` kurulumdan otomatik temizlenir.

## 2.4.9
- Hazır dünyalar: "Geçersiz tür" hatası giderildi. CurseForge'dan dünya arama, sürüm filtresi ve kurulum eklendi; indirilen dünya `saves` klasörüne güvenli biçimde açılır (zip-slip korumalı), kurulu dünyalar listede CurseForge etiketiyle görünür.
- Sunucu ekleme: "Unable to cast object of type Tag to type List<ServerList+Tag>" hatası giderildi (servers.dat yazımı).
- Oyun başlatma: Windows'ta "SHA-1 uyuşmuyor" hatası giderildi; yerel çekirdek Türkçe/Unicode karakterli kullanıcı yollarındaki dosyaları açamıyordu. Artık geniş karakterli yol kullanılır ve gerekirse C# SHA-1'e geçilir.

## 2.4.8
- Android projesi (`android/`), Android derleme iş akışı ve Android/APK'ya ait tüm kod, belge ve mobil arayüz kalıntıları kaldırıldı. Launcher yalnızca Windows (Setup.exe) ve Linux (.deb) içindir.

## 2.4.2
- Lunex Vanilla ana sayfadaki öneri kartından çıkarıldı; Sunucular bölümünde normal bir sunucu satırı olarak görünür.
- Sunucu öneri etiketi, özel tanıtım kartı ve doğrudan katılma akışı kaldırıldı.

## 2.4.0
- Oyun çökünce otomatik teşhis: çökme raporu, JVM `hs_err` ve `latest.log` incelenir; "sorunu otomatik düzelteyim mi?" penceresi teknik detaylarla açılır. RAM artırma, modları kapatma, sürümü onarma ve tekrar deneme önerileri tek tıkla uygulanır; oyun launcher kapalıyken çöktüyse sonraki açılışta yakalanır.
- `riven_core` DLL bulunamazsa dahili C# çekirdeği devreye girer; oyun başlatma, hash/UUID, skin dönüştürme ve tüm özellikler çalışmaya devam eder.
- Hesap sayfasındaki 3D karakter düzeltildi: kenar çatlakları giderildi, katmanlar dışa taşınmıyor, döndürme zaman tabanlı ve akıcı.
- Arayüz performansı: sahne arka planı hedef ~120 FPS'e çıkarıldı, sekme gizliyken çizim durur, gereksiz yeniden çizimler kaldırıldı.
- Sunucular bölümü: instance kendi `servers.dat` dosyasını kullanır; Lunex "Minecraft listende" durumu tema renginden bağımsız yeşil görünür. Ana sayfa Lunex kartından "RIVEN PARTNERİ" etiketi kaldırıldı.
- Yılbaşı stüdyosu hazır kombinleri animasyonlu uygulanır; yeni yıl temalı logo ve süs görselleri eklendi.

## 2.3.10
- Mod/proje ayrıntı sayfasına uyumlu sürüm listeleri, galeri ve kurulu sürüm bilgisi eklendi; eksik API alanlarının arayüzü çökertmesi önlendi.

## 2.3.9
- Mod açıklama sayfasındaki proje kimliği uyuşmazlığı düzeltildi; Modrinth ve CurseForge ayrıntıları doğru açılır.
- CurseForge modpack kurulumu dosya bilgilerini toplu alır; arşiv ve mod indirme aşamaları ilerleme mesajı gösterir.
- Minecraft sunucu listesi seçili instance'ın `servers.dat` dosyasındaki kayıtları gösterir; düz ve gzip NBT biçimleri desteklenir.

## 2.3.8
- Modrinth / CurseForge arama sonuçlarında boş sayısal alanlar güvenli biçimde ele alınıyor.
- JSON yazımı ve API yanıtları .NET 8 serializer resolver ayarıyla sabitlendi; boş CurseForge kimlikleri açıklayıcı hata veriyor.

## 2.3.7
- Lunex Vanilla önerilen sunucu alanı ve sunucu adresini kopyalama düğmesi eklendi.
- Modrinth `.mrpack` ve CurseForge modpack kurulumu Fabric / Forge desteğiyle genişletildi.
- Instance ekranına Minecraft sunucu listesi eklendi; Lunex Vanilla listene kaydedilebilir veya 1.21.11 instance'ından doğrudan açılabilir.
- Lunex Vanilla kartında resmi LX görseli ve doğru web sitesi bağlantısı kullanılıyor.

## 2.3.5
- Microsoft girişi: Resmi Minecraft Launcher uygulama kimliği (`00000000402b5328`) derlemeye gömülü (`app/ClientId.cs`). Kullanıcı Azure Client ID girmez, Hesap sayfasında kutu çıkmaz; giriş sayfasında uygulama "Minecraft Launcher" olarak görünür. GitHub Actions'ta `MS_CLIENT_ID` secret'ı tanımlıysa derleme sırasında bu değer kullanılır.
- Microsoft girişi kodla: "Microsoft ile giriş yap" düğmesi launcher'da bir kod gösterir, microsoft.com/link otomatik açılır, kod girilip giriş bitince launcher kendiliğinden devam eder (v1 cihaz kodu akışı; yönlendirme adresi ya da ek Azure ayarı gerekmez).
- "Premium (resmi launcher)" kartı kaldırıldı. Discord durumu artık sabit uygulama kimliğiyle çalışır: Application ID kutusu ve kurulum yazısı kalktı, sadece aç/kapat seçenekleri var.

## 2.2.5
- Pencere daha büyük açılır (çalışma alanının ~%94'ü, en çok 1920x1120). Sol çubuk yeniden boyutlandırıldı: logo 64 px, instance ve alt düğmeler 50 px, çubuk genişliği 88 px; varsayılan renkler turkuaz.
- Görev çubuğu / Alt+Tab simgesi: pencere simgesi artık açıkça (WM_SETICON) yeni logoya ayarlanır; eski yeşil R logosu görünmez. Görev çubuğunda eski sabitlenmiş kısayol varsa kaldırıp yeniden sabitleyin.
- Yayın (release) işi: Linux .deb derlemesi hata verse bile Windows kurulum dosyası release'e eklenir.
- Sol üstteki logoya tıklayınca / üstüne gelince çıkan kare gölge ve odak halkası kaldırıldı.

## 2.1.5
- Karşılama / ilk açılış ekranı akıcı: yalnızca transform+opacity animasyonu (blur, blend, backdrop-filter kaldırıldı), ekran açılırken arka plan shader'ı durur, ana sayfa tek seferde ve karşılama bitince çizilir (önceden iki kez çiziliyordu), pencere ekrana göre boyutlanmadan animasyon başlamaz.
- Pencere köşeleri yuvarlak (Windows 11'de DWM, Windows 10'da pencere bölgesi). Açılış boyutu büyütüldü (çalışma alanının ~%86'sı, en çok 1760x1040). Sol çubuk kompakt (düğmeler 44 px, alçak pencerede 38 px), instance sayısı pencere yüksekliğine göre ayarlanır; pencere ekrana göre küçük açılırsa açılışta bir kere büyütülüp ortalanır.
- Otomatik güncelleme tamamen sessiz: kurulum/indirme penceresi açılmaz (`/VERYSILENT`), launcher kendiliğinden kapanıp yeniden açılır.
- Giriş ekranı kaldırıldı: oyuncu adı bir kere kaydedilince "Kim oynuyor?" ekranı bir daha çıkmaz. Açılışta sadece logo + "RIVEN LAUNCHER" + aurora arka plan kısa süre görünür (tıklayınca geçilir). İlk açılışta aynı ekranda sadece ad kutusu çıkar; ad bilgisayara kaydedilir. Ad sonradan Hesap sayfasından değiştirilebilir.

## 2.1.1
- Otomatik güncelleme düzeltildi: "Kur" düğmesi artık gerçekten kuruyor (daha önce hiçbir şey yapmıyordu). Windows'ta indirme bitince kendiliğinden kurulur (oyun açıksa kapanınca), kurulum bitince launcher yeniden açılır. Linux'ta pkexec ile `dpkg -i` denenir.

## 2.1.0
### Pencere
- Çerçevesiz pencere: sağ üstte küçült / büyüt / kapat düğmeleri, üst çubuktan sürükleme, kenarlardan boyutlandırma (Photino `SetChromeless`, `/api/win/*` rotaları).
- Açılış boyutu ekrana göre hesaplanır (çalışma alanının ~%78'i; en az 1180x740, en çok 1600x960); ne tam ekran ne küçük. Alt sınır 1000x660.
- Kurulum: kısayollar `riven.ico`'yu açıkça kullanır, eski kısayollar silinir ve kurulum sonunda Windows simge önbelleği yenilenir (eski logo kalıyordu).

### Forge / OptiFine düzeltmeleri
- Forge: kurulu sürüm araması artık `<mc>-` önekiyle yapılır (1.20 için 1.20.1 Forge'u yanlış seçilmiyordu); sürümler sayısal sıralanır (47.10 > 47.2); `Forge` büyük/küçük harf fark etmez.
- Forge: yükleyici Windows'ta `java.exe` ile çalışır (çıktı konsola düşer), başarısız olursa hata mesajına yükleyicinin son satırları eklenir.
- OptiFine: önizleme (pre) sürümleri atlanır, yama adları doğal sıralanır (G10 > G9); kurulu sürüm seçimi de aynı kurala uyar.

### Görsel yenileme
- Yeni logo: arkada buzlu cam küp, önde parlak cam 3B "R", ışık parıltıları; 16 px dahil net.
- `riven.ico` (16–256), favicon'lar, `web/logo.svg`, kurulum sihirbazı görselleri yenilendi.
- `web/refine.css`: renkler aynı kalarak boşluk, hizalama, hero kart, ızgara ve odak halkaları düzenlendi.
- `web/bgfx.js`: yeni arka plan (akan aurora, süzülen cam küpler, yıldız tozu); giriş ekranı aynı zemine ve cam karta geçti.

# Değişiklikler

## 2.0.0 — Büyük güncelleme
- **Yeniden yazım:** Launcher artık Python yerine **C# (.NET 8)** ana uygulama + **C++17** yerel çekirdek.
  - C++: SHA-1, çevrimdışı UUID, PNG/skin işleme, oyun süreci yönetimi, dizin boyutu.
  - C#: sunucu/rotalar, Minecraft kurulumu (Vanilla/Fabric/Forge/OptiFine, Java otomatik indirme), Microsoft girişi, Modrinth/CurseForge, skin, Discord, FPS Boost, güncelleme.
- **Yeni görünüm:** Liquid glass arayüz (cam yüzeyler, imleci izleyen parlama) ve yeşil olmayan, hareketli gece mavisi arka plan. Konsoldan `rivenGlass(false)` ile kapatılabilir.
- **Varsayılan renk Turkuaz** oldu; Yeşil renk seçeneklerinde duruyor. Uygulama ikonu (pencere, görev çubuğu, exe), favicon ve kurulum sihirbazı görselleri de turkuaz.
- **Android kaldırıldı.** Yalnızca Windows (Setup.exe) ve Linux (.deb).
- Aynı web arayüzü ve API sözleşmesi korundu.
- Bilinenler: CurseForge modpack kurulumu ve resmi launcher oturumunu içe aktarma henüz yok; oyun içi temanın dinamik vurgu/cam üretimi taşınmadı.
