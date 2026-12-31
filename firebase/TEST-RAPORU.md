# Corbel 2.9.1 Firebase kontrolü

database.rules.json, yayımlanan Realtime Database kurallarının kopyasıdır. Bu klasör otomatik dağıtım yapmaz.

## Uyumluluk

Alan öncelikleri engellendi. Eski kayıtlarda saat biçimi, şifreli kayıtlarda Base64 yapısı doğrulanıyor. Eski istemciler için anonim okuma ve biçime uygun yazma açık. Düz metin kayıtlar okunabilir ve kayıt sahipliği doğrulanmaz. Kalıcı çözüm için kimlik doğrulama, yalnızca yöneticiye okuma ve kullanıcıya yalnızca kendi kaydını yazma izni gerekir.

## Canlı kontrol

Bu cihazın eski 2.8.3 kaydı aynı içerikle tekrar gönderildi. Şifreli kayıt 2.9.1 ile yeniden şifrelenerek gönderildi. Her iki koşullu PUT isteği HTTP 200 döndürdü. Eski uygulama ayrıca çalıştırılmadı.

İlk okumada 4 eski ve 3 şifreli kayıt çözümlendi. Birleştirmeden sonra 6 uzak hesap ve yerel kayıtlarla toplam 7 kayıt bulundu. Eksik uzak kayıt yoktu.

Kurulu 2.9.1 yönetici panelinde saat 18.11.47 itibarıyla 7 kayıt, 2 aktif ve 5 çevrimdışı hesap görüldü. Hesapların 1 tanesi Microsoft, 6 tanesi crackliydi. GitHub indirme sayısı 442 idi. Sayılar zamanla değişir. Kayıt sayısı benzersiz kişi sayısını göstermez.
