# HesapCep kurulum

## Bir kez kurulacaklar
Node.js 24 veya üzeri (nodejs.org) ve Android Studio 2026.1.4 veya üzeri (developer.android.com/studio).

## Telefonda çalıştırma
1. Zip dosyasını aç. HesapCep klasörüne gir.
2. Windows'ta klasörün adres çubuğuna `cmd` yazıp Enter'a bas (Mac: klasörde Terminal aç).
3. `npm install` (bitince "added ... packages" yazar). npm "install scripts" engellendi derse: `npm install-scripts approve <paket>` ve `npm rebuild`.
4. `npm test` (beklenen: `pass 3`, `fail 0`).
5. `npm run build` (beklenen: `built in ...`).
6. `npx cap add android` (yalnızca ilk sefer).
7. `npx cap sync android`
8. `npx cap open android` (Android Studio açılır, Gradle'ın bitmesini bekle).
9. Telefonda Geliştirici seçenekleri > USB hata ayıklamayı aç, kabloyla bağla.
10. Üstten telefonunu seç, Run (▶) düğmesine bas.

Kod değiştirince: `npm run sync`, sonra tekrar Run.

## Yayın (AAB)
Android Studio > Build > Generate Signed App Bundle > Android App Bundle > Create new keystore. Keystore dosyasını ve şifresini yedekle. release seç.

## Yayından önce kalanlar
- Telefonda kontrol: geri tuşu, klavye, iki tema, kopyala, paylaş.
- Uygulama ikonu, mağaza görselleri, gizlilik politikasının web adresi.
- AdMob: telefon testinden sonra. Eklenince gizlilik metni ve Data Safety güncellenmeli, Avrupa için onay ekranı eklenmeli.
- Kişisel Play hesabı 13 Kasım 2023'ten sonra açıldıysa: 12 test kullanıcısıyla 14 gün kapalı test.
