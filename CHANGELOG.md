# Corbel Launcher (eski adÄ± Riven Launcher)

## 2.8.0
- Fortnite tarzı oyun içi lobi (`LobbyScreen`): Minecraft ana menüsü artık animasyonlu gökyüzü, diyagonal ışık huzmeleri, dönen neon platform, canlı blok karakter önizlemesi, mod seçici kartlar ve eğik sarı `OYNA!` butonu ile açılıyor.
- `DOLAP` sekmesi: 4 lobi teması (`Corbel Mor`, `Lobi Mavi`, `Gün Batımı`, `Gece Siber`), 4 karakter görünümü, pelerin ve elde tutulan eşya aç/kapat seçenekleri (`config/corbel-lobby.properties`).
- GitHub Actions (`build.yml`): `corbeltag-26.x` modlarına ek olarak `corbeltag-1.21.x.jar` derleme işi (`tag121`) eklendi; tüm modlar ve Windows `Setup.exe` birlikte paketleniyor.
- Yönetici paneli ve Firebase güvenliği (`app/Admin.cs`): Düz metin yönetici PIN'i kaldırılıp `PBKDF2-HMAC-SHA256` (100.000 iterasyon, salt + hash) ve sabit zamanlı doğrulama (`FixedTimeEquals`) eklendi; 5 hatalı denemeden sonra artan süreli kilitleme ve 12 saatlik oturum süresi getirildi. Varsayılan Firebase adresi kodda XOR+Base64 ile gizlendi ve `client_id` yol doğrulaması eklendi.
- Açılış ve kapanış animasyonları (`web/fixes.css`, `web/extras.js`): Pencere açılırken `0.38 sn` yumuşak giriş animasyonu ve **Kapat** düğmesiyle kapatırken `210 ms` kapanış animasyonu eklendi (`prefers-reduced-motion` uyumlu).
## 2.7.3
- Otomatik donanÄ±m FPS ayarÄ±: her instance baÅŸlatÄ±ldÄ±ÄŸÄ±nda henÃ¼z ayarlanmamÄ±ÅŸsa (`hw_tier`) CPU, GPU ve RAM otomatik algÄ±lanÄ±r; RAM, G1GC JVM bayraklarÄ± ve `options.txt` ayarlarÄ± (`renderDistance`, `simulationDistance`, `maxFps`, `enableVsync:false`, `particles`, `mipmapLevels`, `entityShadows` vb.) en yÃ¼ksek FPS iÃ§in uygulanÄ±r.
- AntivirÃ¼s dostu donanÄ±m algÄ±lama: Windows'ta `powershell.exe -Command` alt sÃ¼reci yerine CPU/GPU bilgisi doÄŸrudan KayÄ±t Defteri'nden okunur.
- Otomatik sistem dili: ilk aÃ§Ä±lÄ±ÅŸta bilgisayarÄ±n dili TÃ¼rkÃ§e ise `tr` (`tr_tr`), diÄŸer dillerde `en` (`en_us`) otomatik seÃ§ilir.
- FPS Boost dÃ¼zeltmesi: atlanan mod mesajÄ±ndaki sabit `1.21.11` metni artÄ±k instance'Ä±n gerÃ§ek sÃ¼rÃ¼mÃ¼nÃ¼ gÃ¶sterir.
- Ã‡evrimdÄ±ÅŸÄ± skin desteÄŸi ve isteÄŸe baÄŸlÄ± kod imzalama (`signtool.exe`) eklendi.

## 2.5.7
- DÃ¼zeltme: `mods/corbeltag-1.21.x.jar` iÃ§indeki Ã¼Ã§ mixin sÄ±nÄ±fÄ±nda (`InGameHudMixin`, `TitleScreenMixin`, `BadgeMixin`) `@Mixin` aÃ§Ä±klamasÄ± yanlÄ±ÅŸ yerde (`RuntimeVisibleAnnotations`) duruyordu; Mixin yalnÄ±zca `RuntimeInvisibleAnnotations` iÃ§inde aradÄ±ÄŸÄ± iÃ§in 1.21.11'de oyun "Mixin transformation of net.minecraft.client.main.Main failed / missing an @Mixin annotation" hatasÄ±yla aÃ§Ä±lmÄ±yordu. Jar dÃ¼zeltildi; `corbeltag-src/tools/Rw.java` bu durumu derleme sÄ±rasÄ±nda otomatik onaracak ÅŸekilde gÃ¼ncellendi.
- DÃ¼zeltme (26.1 / 26.2): `corbeltag-src` dekompile Ã§Ä±ktÄ±sÄ± olduÄŸu iÃ§in derlenmiyordu; GitHub Actions `tag26` iÅŸi `AutoClicker.java:88-100` (`try (Object ...)`), `More2.java:211` (ulaÅŸÄ±lamayan `break`) ve `More2.java:740` (`List.of(Object)` tÃ¼r hatasÄ±) yÃ¼zÃ¼nden baÅŸarÄ±sÄ±z olup `corbeltag-26.jar` / `corbeltag-26.2.jar` Ã¼retemiyordu. ÃœÃ§Ã¼ de `corbeltag-src` ve `corbeltag-26` iÃ§inde dÃ¼zeltildi (davranÄ±ÅŸ deÄŸiÅŸmedi).
- Minecraft 26.3 desteÄŸi: 26.3 GLFW yerine SDL3 kullandÄ±ÄŸÄ± iÃ§in (tuÅŸ kodlarÄ± SDL scancode) tÃ¼m doÄŸrudan GLFW Ã§aÄŸrÄ±larÄ± yeni `com.riven.tag.Input` sÄ±nÄ±fÄ±na taÅŸÄ±ndÄ±. Bu sÄ±nÄ±f yansÄ±mayla Ã§alÄ±ÅŸÄ±r: GLFW varsa GLFW, yoksa `InputConstants.isKeyDown(int)` + SDL fare durumu kullanÄ±r; GLFW tuÅŸ kodlarÄ±nÄ± SDL scancode'larÄ±na Ã§evirir. Auto Clicker'Ä±n GLFW tÄ±klama taklidi SDL'de devre dÄ±ÅŸÄ± kalÄ±p `startAttack/startUseItem` yoluna dÃ¼ÅŸer. `port26.py`, GitHub Actions (`corbeltag-26.3.jar`, Loom 1.17, Loader 0.19.5) ve launcher (`TagJarName`) 26.3 iÃ§in gÃ¼ncellendi.
- Corbel Tag kopyalama: sÃ¼rÃ¼m adÄ± `26.3-rc1`, `1.21.11-pre3`, `26.2-snapshot-4` gibi Ã¶n sÃ¼rÃ¼mler olsa bile artÄ±k baÅŸÄ±ndaki sÃ¼rÃ¼me (1.21 / 26.1 / 26.2 / 26.3) gÃ¶re doÄŸru jar bulunur ve her Fabric instance'Ä±n `mods` klasÃ¶rÃ¼ne kopyalanÄ±r (oluÅŸtururken, ayarlarÄ± deÄŸiÅŸtirirken, oyun aÃ§Ä±lÄ±rken ve launcher baÅŸlarken). Forge instance'larÄ±na Fabric modu artÄ±k konmaz, varsa eski kopya silinir.

## 2.5.6
- GiriÅŸ ekranÄ±: arka plan indigo-mor-gÃ¼l aurora + yÄ±ldÄ±z tozu ile yenilendi; "Corbel" yazÄ±sÄ± harfleri hafif iÃ§ iÃ§e, degrade ve ince kenarlÄ± olarak yeniden tasarlandÄ±. Vurgu rengi yeÅŸil seÃ§ilse bile giriÅŸ ekranÄ± yeÅŸile dÃ¶nmez (`web/login-corbel.css`).
- Corbel Tag 1.7.0: mod menÃ¼sÃ¼ yeniden tasarlandÄ±. BaÅŸlÄ±k "Corbel"; daha bÃ¼yÃ¼k, hafif ÅŸeffaf pencere; Lunar tarzÄ± aÅŸaÄŸÄ± kaydÄ±rÄ±labilir kart listesi (tekerlek, ok/PageUp/PageDown tuÅŸlarÄ±, kaydÄ±rma Ã§ubuÄŸu); sekmeler (TÃ¼mÃ¼/AÃ§Ä±k/Performans/SavaÅŸ/DÃ¼nya). Bir karta saÄŸ tÄ±klayÄ±nca modÃ¼lÃ¼n ayarlarÄ± ayrÄ± sayfada aÃ§Ä±lÄ±r (sol Ã¼stte Geri dÃ¼ÄŸmesi): aÃ§ma/kapama, Ã¶nizleme, seÃ§enekler, renk, arka plan + opaklÄ±k, yazÄ± gÃ¶lgesi, konum. 12 yeni gÃ¶sterge (Java SÃ¼rÃ¼mÃ¼, Ä°ÅŸletim Sistemi, CPU Ã‡ekirdeÄŸi, Ä°ÅŸ ParÃ§acÄ±ÄŸÄ±, Oyun AÃ§Ä±k SÃ¼resi, Bellek KullanÄ±mÄ±, AyrÄ±lan Bellek, YÄ±lbaÅŸÄ±na Kalan, YÄ±lÄ±n GÃ¼nÃ¼, Blok Konumu, BakÄ±ÅŸ AÃ§Ä±sÄ±, Merkeze UzaklÄ±k); toplam 56 modÃ¼l. Kaynaklar `mods-src/` klasÃ¶rÃ¼nde.

## 2.5.5
- Oyun ana ekranÄ± temasÄ± yenilendi: yeÅŸil tonlar kaldÄ±rÄ±ldÄ± (panoramalar lavanta/indigo, butonlar indigo-mor), yeni 'Corbel' logosu (harfler hafif iÃ§ iÃ§e, degrade + parÄ±ltÄ±), mor 'LAUNCHER' rozeti.
- FPS BOOST sadeleÅŸtirildi: 40 hazÄ±r mod + 60 otomatik bulunan mod yerine yalnÄ±zca en Ã§ok FPS kazandÄ±ran 10 mod kurulur (Fabric API, Sodium, Lithium, FerriteCore, ModernFix, Entity Culling, ImmediatelyFast, More Culling, ScalableLux, Dynamic FPS). Ek mod aramasÄ± kapatÄ±ldÄ±; kurulum Ã§ok daha hÄ±zlÄ± ve hafif.
- Oyun iÃ§i SaÄŸ Shift mod menÃ¼sÃ¼ baÅŸtan tasarlandÄ± (Corbel Tag 1.4.0): sabit ortalanmÄ±ÅŸ pencere (Auto Clicker menÃ¼den Ã§Ä±karÄ±ldÄ±), sekmeler (TÃ¼mÃ¼/Performans/SavaÅŸ/DÃ¼nya), kartlÄ± modÃ¼l Ä±zgarasÄ±, animasyonlu aÃ§/kapa anahtarlarÄ±, renk paleti, opaklÄ±k kaydÄ±rÄ±cÄ±sÄ± ve "Konum dÃ¼zenle" modu (pencere gizlenir, gÃ¶stergeleri istediÄŸin yere sÃ¼rÃ¼klersin).
- Oyun iÃ§i tema (CorbelUI) dÃ¼zeltildi: Minecraft 1.21.9+ eski pack.mcmeta biÃ§imini "bozuk" sayÄ±p paketi hiÃ§ yÃ¼klemiyordu; artÄ±k sÃ¼rÃ¼me gÃ¶re min_format/max_format yazÄ±lÄ±yor. Her aÃ§Ä±lÄ±ÅŸta paket yeniden kurulup aÃ§Ä±k hÃ¢le getiriliyor, "uyumsuz paketler" listesinden Ã§Ä±karÄ±lÄ±yor ve oyun dili ilk seferde TÃ¼rkÃ§e yapÄ±lÄ±yor (sonra seÃ§imine dokunulmaz).
- Yeni gÃ¶rÃ¼nÃ¼m: ana ekranda CORBEL logosu (zÃ¼mrÃ¼t-turkuaz-mor degrade), renkli degrade butonlar (normal / Ã¼zerine gelince / pasif), uyumlu renk ayarlÄ± gÃ¼ndÃ¼z-gece arka planÄ± ve geniÅŸletilmiÅŸ TÃ¼rkÃ§e splash yazÄ±larÄ±.
- Corbel Tag 1.5.0: 12 yeni gÃ¶sterge modÃ¼lÃ¼ (Tarih, YÃ¼kseklik, Nether KoordinatÄ±, Chunk Konumu, Mesafe SayacÄ±, GÃ¼n SayacÄ±, Ay FazÄ±, Gece/GÃ¼ndÃ¼z, EÅŸya Adedi, FPS GrafiÄŸi, Sistem Bilgisi, HÄ±z km/sa); toplam 30 modÃ¼l. Mod, her 1.21.11 instance'a (Forge hariÃ§) oyun aÃ§Ä±lÄ±rken otomatik kurulur ve gÃ¼ncel sÃ¼rÃ¼mle deÄŸiÅŸtirilir.
- Corbel Tag 1.6.0: 14 yeni modÃ¼l daha, toplam 44. GÃ¶rÃ¼ÅŸ: Fullbright (karanlÄ±kta tam aydÄ±nlÄ±k), YakÄ±nlaÅŸtÄ±rma (C tuÅŸu). SavaÅŸ: DÃ¼ÅŸÃ¼k Can, AÃ§lÄ±k ve ZÄ±rh KÄ±rÄ±lma uyarÄ±larÄ±, ZÄ±rh Ã–zeti, KoÅŸma/EÄŸilme durumu, SavaÅŸ Paneli (FPS+Ping+CPS tek satÄ±r). Performans: FPS DÃ¼ÅŸÃ¼k %1, Kare SÃ¼resi GrafiÄŸi, Bellek GrafiÄŸi, Ã‡Ã¶p Toplama (GC), CPU YÃ¼kÃ¼, Grafik AyarlarÄ±. FPS BOOST orta seviyede de hÄ±zlÄ± grafik moduna geÃ§er.

## 2.5.4
- Ä°sim dÃ¼zeltmesi: launcher iÃ§inde ve aÃ§Ä±lÄ±ÅŸ/giriÅŸ ekranlarÄ±nda "Corbel" yerine "Corbel Launcher" yazÄ±yor; exe adÄ± "Corbel Launcher.exe" oldu (kurucu, kÄ±sayollar ve .deb paketi de buna gÃ¶re gÃ¼ncellendi). Minecraft iÃ§indeki resource pack'ler ve Corbel Tag modu "Corbel" olarak kaldÄ±.

## 2.5.3
- FPS BOOST: hazÄ±r liste 24'ten 40'a Ã§Ä±karÄ±ldÄ± ve ayrÄ±ca Modrinth'te 1.21.11 + Fabric iÃ§in "optimization" kategorisindeki en Ã§ok indirilen istemci modlarÄ± (en fazla 60 tane) otomatik bulunup kuruluyor; Ã§izim motorunu deÄŸiÅŸtiren/Ã§akÄ±ÅŸan modlar (Iris, Canvas, VulkanMod vb.) hariÃ§ tutulur (Alternate Current, Very Many Players, Bobby, Ixeris, Indium, DashLoader, Exordium, Mod Menu, spark vb.). SeÃ§ilen sÃ¼rÃ¼m iÃ§in Ã§Ä±kmamÄ±ÅŸ modlar hata vermeden "atlandÄ±" olur; kurulabilen kadarÄ± kurulur.

## 2.5.2
- Yeni logo: koyu zemin Ã¼zerinde aÃ§Ä±k altÄ±gen "C" halkasÄ± ve ortada zÃ¼mrÃ¼t kÃ¼p (`web/logo.svg`, favicon'lar, `riven.ico`, tÃ¼m yÄ±lbaÅŸÄ± logo varyantlarÄ± yeniden Ã¼retildi).
- YÄ±lbaÅŸÄ± sayacÄ± havai fiÅŸeÄŸi: ses baÅŸtan yazÄ±ldÄ± (ortak sÄ±kÄ±ÅŸtÄ±rÄ±cÄ± + yankÄ±, tÄ±klamasÄ±z yumuÅŸak atak, paylaÅŸÄ±lan gÃ¼rÃ¼ltÃ¼ tamponu, aynÄ± anda en fazla 6 patlama sesi, yÃ¼kseklikle gecikmeli patlama sesi); animasyon: renk paletleri, yeni "Ã§ift renk" patlamasÄ±, yoÄŸun anda parÃ§acÄ±k azaltma, art arda tÄ±klamada roket sÄ±nÄ±rÄ±.

## 2.5.1
- YÄ±lbaÅŸÄ± logosu: ÅŸapka yeniden Ã§izildi ve logonun sol Ã¼st kÃ¶ÅŸesine oturacak ÅŸekilde konumlandÄ±rÄ±ldÄ± (`tools/gen_ny_logos.py hat`).
- YÄ±lbaÅŸÄ± sayacÄ± artÄ±k gerÃ§ekten geriye sayar (gÃ¼n + saat:dakika:saniye, saniyede bir gÃ¼ncellenir); sayaca tÄ±klayÄ±nca sesli, gerÃ§ekÃ§i havai fiÅŸek gÃ¶sterisi (iz bÄ±rakan roketler, parlayan kÄ±vÄ±lcÄ±mlar, Ä±ÅŸÄ±k patlamasÄ±, 5 farklÄ± patlama tÃ¼rÃ¼).
- Ãœst Ã§ubuÄŸa FPS butonunun yanÄ±na sÃ¼rÃ¼m etiketi eklendi.
- FPS butonu animasyon hatasÄ± giderildi (Ä±ÅŸÄ±k sÃ¼pÃ¼rmesi buton dÄ±ÅŸÄ±na taÅŸÄ±yordu; modal satÄ±rlarÄ± her 0,8 sn'de yeniden Ã§izilip titriyordu; art arda tÄ±klamada birden Ã§ok pencere aÃ§Ä±lÄ±yordu).
- FPS BOOST: 11 yerine 24 FPS modu (Sodium, Lithium, C2ME, ScalableLux, Noisium, ModernFix, ImmediatelyFast, Entity Culling, ...). 1.21.11 iÃ§in sÃ¼rÃ¼mÃ¼ olmayan mod hata deÄŸil "atlandÄ±" olur.
- FPS BOOST: bilgisayarÄ±n donanÄ±mÄ± (iÅŸlemci, ekran kartÄ±, RAM) okunur; instance'a donanÄ±ma gÃ¶re RAM + Java (G1) bayraklarÄ± ve oyun iÃ§i ayarlar (render/simÃ¼lasyon mesafesi, parÃ§acÄ±k, mipmap, bulut, grafik modu...) yazÄ±lÄ±r.
- Oyun iÃ§i resource pack dÃ¼zeltildi: dosyalar zip'in kÃ¶kÃ¼ne konduÄŸu iÃ§in Minecraft hiÃ§birini tanÄ±mÄ±yordu; artÄ±k gerÃ§ek `assets/minecraft/...` yollarÄ±na eÅŸlenir (panorama, logo, butonlar, menÃ¼ zemini, splash).

## 2.5.0
- Uygulama adÄ± **Corbel** oldu: pencere, kurulum, kÄ±sayollar, .deb paketi, giriÅŸ/karÅŸÄ±lama ekranÄ±. "LAUNCHER" yazÄ±sÄ± kaldÄ±rÄ±ldÄ±.
- YÄ±lbaÅŸÄ± logolarÄ± (ÅŸapka, kurdele, kardan adam, Ã§am, yÄ±ldÄ±z) yeni logoyla yeniden Ã¼retildi (`tools/gen_ny_logos.py`).
- Yeni logo: sÄ±vÄ± cam (liquid glass) "C" iÅŸareti ve zÃ¼mrÃ¼t Minecraft kÃ¼pÃ¼ (`web/logo.svg`, favicon'lar, `riven.ico`, kurulum sihirbazÄ± gÃ¶rselleri).
- Arka plan: baÅŸtan Minecraft sahnesi (`web/mcscene.js`, `web/mcbg.css`): piksel gece gÃ¶kyÃ¼zÃ¼, yÄ±ldÄ±zlar, kare ay, bloklu bulutlar, paralaks daÄŸ/orman/Ã§imen-toprak-taÅŸ katmanlarÄ± (kÃ¶mÃ¼r, demir, altÄ±n, elmas cevheri), havada sÃ¼zÃ¼len Ã§imen/elmas/cam/parlaktaÅŸ/TNT bloklarÄ± ve ateÅŸ bÃ¶cekleri. 120 FPS hedefi (ekran yenileme hÄ±zÄ±yla sÄ±nÄ±rlÄ±), sekme gizliyken durur, "hareketi azalt" ayarÄ±na uyar. Piksel nebula, gÃ¶ller (suda parÄ±ltÄ±), daÄŸ zirvelerinde kar, ufukta sis ve ara sÄ±ra kayan yÄ±ldÄ±z eklendi; YÄ±lbaÅŸÄ± temasÄ±nda dÃ¼nya karlÄ± olur (ladin ormanÄ±, karlÄ± Ã§imen bloklarÄ±, buz gÃ¶ller).
- Oyun iÃ§i resource pack: yeni CORBEL baÅŸlÄ±ÄŸÄ± (1.19.3+ ve 1.14-1.19.2), "LAUNCHER" rozeti kaldÄ±rÄ±ldÄ± (`edition.png` boÅŸ), yeni butonlar/yazÄ± kutusu/kaydÄ±rÄ±cÄ±/menÃ¼ zeminleri, yeniden Ã¼retilen gÃ¼ndÃ¼z ve gece panoramalarÄ±.
- Riven Tag modu **Corbel Tag** oldu (`mods/corbeltag-1.21.11.jar`): yeni rozet logosu, yeni arkadaÅŸ simgesi, mod menÃ¼sÃ¼ baÅŸlÄ±ÄŸÄ±. Eski `riventag-*.jar` ve `RivenUI.zip` kurulumdan otomatik temizlenir.

## 2.4.9
- HazÄ±r dÃ¼nyalar: "GeÃ§ersiz tÃ¼r" hatasÄ± giderildi. CurseForge'dan dÃ¼nya arama, sÃ¼rÃ¼m filtresi ve kurulum eklendi; indirilen dÃ¼nya `saves` klasÃ¶rÃ¼ne gÃ¼venli biÃ§imde aÃ§Ä±lÄ±r (zip-slip korumalÄ±), kurulu dÃ¼nyalar listede CurseForge etiketiyle gÃ¶rÃ¼nÃ¼r.
- Sunucu ekleme: "Unable to cast object of type Tag to type List<ServerList+Tag>" hatasÄ± giderildi (servers.dat yazÄ±mÄ±).
- Oyun baÅŸlatma: Windows'ta "SHA-1 uyuÅŸmuyor" hatasÄ± giderildi; yerel Ã§ekirdek TÃ¼rkÃ§e/Unicode karakterli kullanÄ±cÄ± yollarÄ±ndaki dosyalarÄ± aÃ§amÄ±yordu. ArtÄ±k geniÅŸ karakterli yol kullanÄ±lÄ±r ve gerekirse C# SHA-1'e geÃ§ilir.

## 2.4.8
- Android projesi (`android/`), Android derleme iÅŸ akÄ±ÅŸÄ± ve Android/APK'ya ait tÃ¼m kod, belge ve mobil arayÃ¼z kalÄ±ntÄ±larÄ± kaldÄ±rÄ±ldÄ±. Launcher yalnÄ±zca Windows (Setup.exe) ve Linux (.deb) iÃ§indir.

## 2.4.2
- Lunex Vanilla ana sayfadaki Ã¶neri kartÄ±ndan Ã§Ä±karÄ±ldÄ±; Sunucular bÃ¶lÃ¼mÃ¼nde normal bir sunucu satÄ±rÄ± olarak gÃ¶rÃ¼nÃ¼r.
- Sunucu Ã¶neri etiketi, Ã¶zel tanÄ±tÄ±m kartÄ± ve doÄŸrudan katÄ±lma akÄ±ÅŸÄ± kaldÄ±rÄ±ldÄ±.

## 2.4.0
- Oyun Ã§Ã¶kÃ¼nce otomatik teÅŸhis: Ã§Ã¶kme raporu, JVM `hs_err` ve `latest.log` incelenir; "sorunu otomatik dÃ¼zelteyim mi?" penceresi teknik detaylarla aÃ§Ä±lÄ±r. RAM artÄ±rma, modlarÄ± kapatma, sÃ¼rÃ¼mÃ¼ onarma ve tekrar deneme Ã¶nerileri tek tÄ±kla uygulanÄ±r; oyun launcher kapalÄ±yken Ã§Ã¶ktÃ¼yse sonraki aÃ§Ä±lÄ±ÅŸta yakalanÄ±r.
- `riven_core` DLL bulunamazsa dahili C# Ã§ekirdeÄŸi devreye girer; oyun baÅŸlatma, hash/UUID, skin dÃ¶nÃ¼ÅŸtÃ¼rme ve tÃ¼m Ã¶zellikler Ã§alÄ±ÅŸmaya devam eder.
- Hesap sayfasÄ±ndaki 3D karakter dÃ¼zeltildi: kenar Ã§atlaklarÄ± giderildi, katmanlar dÄ±ÅŸa taÅŸÄ±nmÄ±yor, dÃ¶ndÃ¼rme zaman tabanlÄ± ve akÄ±cÄ±.
- ArayÃ¼z performansÄ±: sahne arka planÄ± hedef ~120 FPS'e Ã§Ä±karÄ±ldÄ±, sekme gizliyken Ã§izim durur, gereksiz yeniden Ã§izimler kaldÄ±rÄ±ldÄ±.
- Sunucular bÃ¶lÃ¼mÃ¼: instance kendi `servers.dat` dosyasÄ±nÄ± kullanÄ±r; Lunex "Minecraft listende" durumu tema renginden baÄŸÄ±msÄ±z yeÅŸil gÃ¶rÃ¼nÃ¼r. Ana sayfa Lunex kartÄ±ndan "RIVEN PARTNERÄ°" etiketi kaldÄ±rÄ±ldÄ±.
- YÄ±lbaÅŸÄ± stÃ¼dyosu hazÄ±r kombinleri animasyonlu uygulanÄ±r; yeni yÄ±l temalÄ± logo ve sÃ¼s gÃ¶rselleri eklendi.

## 2.3.10
- Mod/proje ayrÄ±ntÄ± sayfasÄ±na uyumlu sÃ¼rÃ¼m listeleri, galeri ve kurulu sÃ¼rÃ¼m bilgisi eklendi; eksik API alanlarÄ±nÄ±n arayÃ¼zÃ¼ Ã§Ã¶kertmesi Ã¶nlendi.

## 2.3.9
- Mod aÃ§Ä±klama sayfasÄ±ndaki proje kimliÄŸi uyuÅŸmazlÄ±ÄŸÄ± dÃ¼zeltildi; Modrinth ve CurseForge ayrÄ±ntÄ±larÄ± doÄŸru aÃ§Ä±lÄ±r.
- CurseForge modpack kurulumu dosya bilgilerini toplu alÄ±r; arÅŸiv ve mod indirme aÅŸamalarÄ± ilerleme mesajÄ± gÃ¶sterir.
- Minecraft sunucu listesi seÃ§ili instance'Ä±n `servers.dat` dosyasÄ±ndaki kayÄ±tlarÄ± gÃ¶sterir; dÃ¼z ve gzip NBT biÃ§imleri desteklenir.

## 2.3.8
- Modrinth / CurseForge arama sonuÃ§larÄ±nda boÅŸ sayÄ±sal alanlar gÃ¼venli biÃ§imde ele alÄ±nÄ±yor.
- JSON yazÄ±mÄ± ve API yanÄ±tlarÄ± .NET 8 serializer resolver ayarÄ±yla sabitlendi; boÅŸ CurseForge kimlikleri aÃ§Ä±klayÄ±cÄ± hata veriyor.

## 2.3.7
- Lunex Vanilla Ã¶nerilen sunucu alanÄ± ve sunucu adresini kopyalama dÃ¼ÄŸmesi eklendi.
- Modrinth `.mrpack` ve CurseForge modpack kurulumu Fabric / Forge desteÄŸiyle geniÅŸletildi.
- Instance ekranÄ±na Minecraft sunucu listesi eklendi; Lunex Vanilla listene kaydedilebilir veya 1.21.11 instance'Ä±ndan doÄŸrudan aÃ§Ä±labilir.
- Lunex Vanilla kartÄ±nda resmi LX gÃ¶rseli ve doÄŸru web sitesi baÄŸlantÄ±sÄ± kullanÄ±lÄ±yor.

## 2.3.5
- Microsoft giriÅŸi: Resmi Minecraft Launcher uygulama kimliÄŸi (`00000000402b5328`) derlemeye gÃ¶mÃ¼lÃ¼ (`app/ClientId.cs`). KullanÄ±cÄ± Azure Client ID girmez, Hesap sayfasÄ±nda kutu Ã§Ä±kmaz; giriÅŸ sayfasÄ±nda uygulama "Minecraft Launcher" olarak gÃ¶rÃ¼nÃ¼r. GitHub Actions'ta `MS_CLIENT_ID` secret'Ä± tanÄ±mlÄ±ysa derleme sÄ±rasÄ±nda bu deÄŸer kullanÄ±lÄ±r.
- Microsoft giriÅŸi kodla: "Microsoft ile giriÅŸ yap" dÃ¼ÄŸmesi launcher'da bir kod gÃ¶sterir, microsoft.com/link otomatik aÃ§Ä±lÄ±r, kod girilip giriÅŸ bitince launcher kendiliÄŸinden devam eder (v1 cihaz kodu akÄ±ÅŸÄ±; yÃ¶nlendirme adresi ya da ek Azure ayarÄ± gerekmez).
- "Premium (resmi launcher)" kartÄ± kaldÄ±rÄ±ldÄ±. Discord durumu artÄ±k sabit uygulama kimliÄŸiyle Ã§alÄ±ÅŸÄ±r: Application ID kutusu ve kurulum yazÄ±sÄ± kalktÄ±, sadece aÃ§/kapat seÃ§enekleri var.

## 2.2.5
- Pencere daha bÃ¼yÃ¼k aÃ§Ä±lÄ±r (Ã§alÄ±ÅŸma alanÄ±nÄ±n ~%94'Ã¼, en Ã§ok 1920x1120). Sol Ã§ubuk yeniden boyutlandÄ±rÄ±ldÄ±: logo 64 px, instance ve alt dÃ¼ÄŸmeler 50 px, Ã§ubuk geniÅŸliÄŸi 88 px; varsayÄ±lan renkler turkuaz.
- GÃ¶rev Ã§ubuÄŸu / Alt+Tab simgesi: pencere simgesi artÄ±k aÃ§Ä±kÃ§a (WM_SETICON) yeni logoya ayarlanÄ±r; eski yeÅŸil R logosu gÃ¶rÃ¼nmez. GÃ¶rev Ã§ubuÄŸunda eski sabitlenmiÅŸ kÄ±sayol varsa kaldÄ±rÄ±p yeniden sabitleyin.
- YayÄ±n (release) iÅŸi: Linux .deb derlemesi hata verse bile Windows kurulum dosyasÄ± release'e eklenir.
- Sol Ã¼stteki logoya tÄ±klayÄ±nca / Ã¼stÃ¼ne gelince Ã§Ä±kan kare gÃ¶lge ve odak halkasÄ± kaldÄ±rÄ±ldÄ±.

## 2.1.5
- KarÅŸÄ±lama / ilk aÃ§Ä±lÄ±ÅŸ ekranÄ± akÄ±cÄ±: yalnÄ±zca transform+opacity animasyonu (blur, blend, backdrop-filter kaldÄ±rÄ±ldÄ±), ekran aÃ§Ä±lÄ±rken arka plan shader'Ä± durur, ana sayfa tek seferde ve karÅŸÄ±lama bitince Ã§izilir (Ã¶nceden iki kez Ã§iziliyordu), pencere ekrana gÃ¶re boyutlanmadan animasyon baÅŸlamaz.
- Pencere kÃ¶ÅŸeleri yuvarlak (Windows 11'de DWM, Windows 10'da pencere bÃ¶lgesi). AÃ§Ä±lÄ±ÅŸ boyutu bÃ¼yÃ¼tÃ¼ldÃ¼ (Ã§alÄ±ÅŸma alanÄ±nÄ±n ~%86'sÄ±, en Ã§ok 1760x1040). Sol Ã§ubuk kompakt (dÃ¼ÄŸmeler 44 px, alÃ§ak pencerede 38 px), instance sayÄ±sÄ± pencere yÃ¼ksekliÄŸine gÃ¶re ayarlanÄ±r; pencere ekrana gÃ¶re kÃ¼Ã§Ã¼k aÃ§Ä±lÄ±rsa aÃ§Ä±lÄ±ÅŸta bir kere bÃ¼yÃ¼tÃ¼lÃ¼p ortalanÄ±r.
- Otomatik gÃ¼ncelleme tamamen sessiz: kurulum/indirme penceresi aÃ§Ä±lmaz (`/VERYSILENT`), launcher kendiliÄŸinden kapanÄ±p yeniden aÃ§Ä±lÄ±r.
- GiriÅŸ ekranÄ± kaldÄ±rÄ±ldÄ±: oyuncu adÄ± bir kere kaydedilince "Kim oynuyor?" ekranÄ± bir daha Ã§Ä±kmaz. AÃ§Ä±lÄ±ÅŸta sadece logo + "RIVEN LAUNCHER" + aurora arka plan kÄ±sa sÃ¼re gÃ¶rÃ¼nÃ¼r (tÄ±klayÄ±nca geÃ§ilir). Ä°lk aÃ§Ä±lÄ±ÅŸta aynÄ± ekranda sadece ad kutusu Ã§Ä±kar; ad bilgisayara kaydedilir. Ad sonradan Hesap sayfasÄ±ndan deÄŸiÅŸtirilebilir.

## 2.1.1
- Otomatik gÃ¼ncelleme dÃ¼zeltildi: "Kur" dÃ¼ÄŸmesi artÄ±k gerÃ§ekten kuruyor (daha Ã¶nce hiÃ§bir ÅŸey yapmÄ±yordu). Windows'ta indirme bitince kendiliÄŸinden kurulur (oyun aÃ§Ä±ksa kapanÄ±nca), kurulum bitince launcher yeniden aÃ§Ä±lÄ±r. Linux'ta pkexec ile `dpkg -i` denenir.

## 2.1.0
### Pencere
- Ã‡erÃ§evesiz pencere: saÄŸ Ã¼stte kÃ¼Ã§Ã¼lt / bÃ¼yÃ¼t / kapat dÃ¼ÄŸmeleri, Ã¼st Ã§ubuktan sÃ¼rÃ¼kleme, kenarlardan boyutlandÄ±rma (Photino `SetChromeless`, `/api/win/*` rotalarÄ±).
- AÃ§Ä±lÄ±ÅŸ boyutu ekrana gÃ¶re hesaplanÄ±r (Ã§alÄ±ÅŸma alanÄ±nÄ±n ~%78'i; en az 1180x740, en Ã§ok 1600x960); ne tam ekran ne kÃ¼Ã§Ã¼k. Alt sÄ±nÄ±r 1000x660.
- Kurulum: kÄ±sayollar `riven.ico`'yu aÃ§Ä±kÃ§a kullanÄ±r, eski kÄ±sayollar silinir ve kurulum sonunda Windows simge Ã¶nbelleÄŸi yenilenir (eski logo kalÄ±yordu).

### Forge / OptiFine dÃ¼zeltmeleri
- Forge: kurulu sÃ¼rÃ¼m aramasÄ± artÄ±k `<mc>-` Ã¶nekiyle yapÄ±lÄ±r (1.20 iÃ§in 1.20.1 Forge'u yanlÄ±ÅŸ seÃ§ilmiyordu); sÃ¼rÃ¼mler sayÄ±sal sÄ±ralanÄ±r (47.10 > 47.2); `Forge` bÃ¼yÃ¼k/kÃ¼Ã§Ã¼k harf fark etmez.
- Forge: yÃ¼kleyici Windows'ta `java.exe` ile Ã§alÄ±ÅŸÄ±r (Ã§Ä±ktÄ± konsola dÃ¼ÅŸer), baÅŸarÄ±sÄ±z olursa hata mesajÄ±na yÃ¼kleyicinin son satÄ±rlarÄ± eklenir.
- OptiFine: Ã¶nizleme (pre) sÃ¼rÃ¼mleri atlanÄ±r, yama adlarÄ± doÄŸal sÄ±ralanÄ±r (G10 > G9); kurulu sÃ¼rÃ¼m seÃ§imi de aynÄ± kurala uyar.

### GÃ¶rsel yenileme
- Yeni logo: arkada buzlu cam kÃ¼p, Ã¶nde parlak cam 3B "R", Ä±ÅŸÄ±k parÄ±ltÄ±larÄ±; 16 px dahil net.
- `riven.ico` (16â€“256), favicon'lar, `web/logo.svg`, kurulum sihirbazÄ± gÃ¶rselleri yenilendi.
- `web/refine.css`: renkler aynÄ± kalarak boÅŸluk, hizalama, hero kart, Ä±zgara ve odak halkalarÄ± dÃ¼zenlendi.
- `web/bgfx.js`: yeni arka plan (akan aurora, sÃ¼zÃ¼len cam kÃ¼pler, yÄ±ldÄ±z tozu); giriÅŸ ekranÄ± aynÄ± zemine ve cam karta geÃ§ti.

# DeÄŸiÅŸiklikler

## 2.0.0 â€” BÃ¼yÃ¼k gÃ¼ncelleme
- **Yeniden yazÄ±m:** Launcher artÄ±k Python yerine **C# (.NET 8)** ana uygulama + **C++17** yerel Ã§ekirdek.
  - C++: SHA-1, Ã§evrimdÄ±ÅŸÄ± UUID, PNG/skin iÅŸleme, oyun sÃ¼reci yÃ¶netimi, dizin boyutu.
  - C#: sunucu/rotalar, Minecraft kurulumu (Vanilla/Fabric/Forge/OptiFine, Java otomatik indirme), Microsoft giriÅŸi, Modrinth/CurseForge, skin, Discord, FPS Boost, gÃ¼ncelleme.
- **Yeni gÃ¶rÃ¼nÃ¼m:** Liquid glass arayÃ¼z (cam yÃ¼zeyler, imleci izleyen parlama) ve yeÅŸil olmayan, hareketli gece mavisi arka plan. Konsoldan `rivenGlass(false)` ile kapatÄ±labilir.
- **VarsayÄ±lan renk Turkuaz** oldu; YeÅŸil renk seÃ§eneklerinde duruyor. Uygulama ikonu (pencere, gÃ¶rev Ã§ubuÄŸu, exe), favicon ve kurulum sihirbazÄ± gÃ¶rselleri de turkuaz.
- **Android kaldÄ±rÄ±ldÄ±.** YalnÄ±zca Windows (Setup.exe) ve Linux (.deb).
- AynÄ± web arayÃ¼zÃ¼ ve API sÃ¶zleÅŸmesi korundu.
- Bilinenler: CurseForge modpack kurulumu ve resmi launcher oturumunu iÃ§e aktarma henÃ¼z yok; oyun iÃ§i temanÄ±n dinamik vurgu/cam Ã¼retimi taÅŸÄ±nmadÄ±.
