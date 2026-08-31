# Sistem Tata Surya ku

Aplikasi mobile belajar tata surya sederhana, dibuat dengan **React Native 0.87**
(bare workflow, TypeScript). Semua screen dibungkus `SafeAreaView` dari
`react-native-safe-area-context`.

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
| `MenuUtamaScreen` | Judul aplikasi dan tombol **Belajar**, **Flashcard**, **Keluar** (konfirmasi lewat `Alert`, lalu `BackHandler.exitApp()`). |
| `BelajarScreen` | Daftar 13 materi: Tata Surya, Matahari, Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus, Bulan, Galaksi, Asteroid. |
| `DetailMateriScreen` | Ringkasan fakta penting dan penjelasan lengkap tiap materi. |
| `FlashcardScreen` | 16 kartu tanya-jawab dengan animasi balik (`Animated` + `rotateY`), tombol Sebelumnya/Berikutnya, dan Acak Kartu. |

Navigasi memakai `@react-navigation/native-stack` dengan header bawaan
dimatikan, karena tiap screen memakai header sendiri di atas latar luar angkasa.

## Struktur

```
src/
  assets/bg.jpg              latar luar angkasa
  components/Layar.tsx       bingkai screen: latar + SafeAreaView
  components/Tombol.tsx      tombol kuning/merah/tipis
  data/materi.ts             materi belajar (13 topik)
  data/flashcards.ts         soal flashcard (16 kartu)
  navigation/types.ts        tipe parameter stack
  screens/                   keempat screen aplikasi
  theme.ts                   warna dan jarak
```

Menambah materi baru cukup dengan menambahkan satu objek ke array `MATERI`;
daftar tombol pada menu Belajar dibuat otomatis dari array tersebut.

Sumber materi: dokumen *Tata surya*.
