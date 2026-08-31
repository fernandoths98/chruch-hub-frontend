# Sistem Tata Surya ku

Aplikasi mobile belajar tata surya sederhana, dibuat dengan **React Native 0.87**
(bare workflow, TypeScript). Semua screen dibungkus `SafeAreaView` dari
`react-native-safe-area-context`.

Panduan lengkap khusus Android (termasuk cara menjalankan lewat Android Studio
dan membuat APK release) tersedia di
[`docs/Panduan-Penggunaan-Android.pdf`](docs/Panduan-Penggunaan-Android.pdf).

## Menjalankan

```bash
npm install

# Android
npm run android

# iOS (macOS)
cd ios && pod install && cd ..
npm run ios
```

Perintah bantu lain:

```bash
npm run start      # Metro bundler
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm test           # Jest
```

## Isi aplikasi

| Screen | Isi |
| --- | --- |
| `MenuUtamaScreen` | Judul aplikasi dan tombol **Belajar**, **Flashcard**, **Keluar**. Tombol Keluar (dan tombol back perangkat) memunculkan popup `DialogKeluar`; pilihan **Ya** memanggil `BackHandler.exitApp()`. |
| `BelajarScreen` | Daftar 13 materi: Tata Surya, Matahari, Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus, Bulan, Galaksi, Asteroid. |
| `DetailMateriScreen` | Gambar materi, ringkasan fakta penting, lalu penjelasan lengkap. |
| `FlashcardScreen` | 16 kartu tanya-jawab dengan animasi balik (`Animated` + `rotateY`), tombol Sebelumnya/Berikutnya, dan Acak Kartu. |

Navigasi memakai `@react-navigation/native-stack` dengan header bawaan
dimatikan, karena tiap screen memakai header sendiri di atas latar luar angkasa.

## Struktur

```
src/
  assets/bg.jpg              latar luar angkasa
  assets/materi/             gambar tiap materi (tampil di atas penjelasan)
  components/Layar.tsx       bingkai screen: latar + SafeAreaView
  components/Tombol.tsx      tombol kuning/merah/tipis
  components/DialogKeluar.tsx  popup konfirmasi keluar (Ya / Tidak)
  data/materi.ts             materi belajar (13 topik)
  data/flashcards.ts         soal flashcard (16 kartu)
  navigation/types.ts        tipe parameter stack
  screens/                   keempat screen aplikasi
  theme.ts                   warna dan jarak
```

Menambah materi baru cukup dengan menambahkan satu objek ke array `MATERI`;
daftar tombol pada menu Belajar dibuat otomatis dari array tersebut.

## Gambar materi

Gambar tiap topik disimpan di `src/assets/materi/<id-materi>.jpg` dan
dihubungkan lewat properti `gambar` pada array `MATERI`:

```ts
{
  id: 'bumi',
  nama: 'Bumi',
  gambar: require('../assets/materi/bumi.jpg'),
  ...
}
```

Properti `gambar` bersifat opsional — materi yang belum punya gambar tetap
tampil normal, hanya tanpa gambar. Saat ini gambar tersedia untuk: Tata Surya,
Matahari, Merkurius, Venus, Bumi, Bulan, Galaksi, dan Asteroid. Belum ada
gambar untuk Mars, Jupiter, Saturnus, Uranus, dan Neptunus.

## Ikon aplikasi

Ikon dibuat dari gambar logo tata surya dan tersedia dalam tiga bentuk:

- `mipmap-*/ic_launcher.png` — ikon persegi (48–192 px).
- `mipmap-*/ic_launcher_round.png` — ikon bulat.
- `mipmap-anydpi-v26/ic_launcher.xml` — adaptive icon (Android 8+), dengan
  lapisan depan `ic_launcher_foreground.png` dan warna latar
  `@color/ic_launcher_background` (`#062F43`) di `values/colors.xml`.

## Build APK release

```bash
cd android
./gradlew assembleRelease
# hasil: android/app/build/outputs/apk/release/app-release.apk
```

Secara bawaan blok `release` pada `android/app/build.gradle` masih memakai
`debug.keystore`. Untuk rilis sungguhan, buat keystore sendiri lebih dulu
(lihat https://reactnative.dev/docs/signed-apk-android).

Sumber materi: dokumen *Tata surya*.
