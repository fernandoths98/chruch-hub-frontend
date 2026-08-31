# Sistem Tata Surya ku

Aplikasi belajar tata surya sederhana untuk anak, dibuat sebagai satu berkas HTML
mandiri (offline, tanpa server, tanpa dependensi).

## Cara menjalankan

Buka `index.html` dengan browser apa pun (HP atau komputer). Tidak perlu install
apa-apa dan tidak perlu koneksi internet — gambar latar sudah tertanam di dalam
berkas, sehingga `index.html` bisa langsung dikirim/disalin ke HP dan dibuka.

## Isi aplikasi

- **Menu Utama** — tombol `Belajar`, `Flashcard`, dan `Keluar`.
- **Belajar** — daftar 13 materi: Tata Surya, Matahari, Merkurius, Venus, Bumi,
  Mars, Jupiter, Saturnus, Uranus, Neptunus, Bulan, Galaksi, dan Asteroid.
  Setiap materi menampilkan ringkasan fakta penting lalu penjelasan lengkapnya.
- **Flashcard** — 16 kartu tanya-jawab. Ketuk kartu untuk membalik, lalu geser
  dengan tombol `Sebelumnya` / `Berikutnya`, atau `Acak Kartu` untuk mengacak urutan.
- **Keluar** — konfirmasi sebelum menutup aplikasi.

## Struktur

Seluruh aplikasi ada di `index.html`:

- `MATERI` — data materi belajar (nama, ikon, poin fakta, dan paragraf isi).
- `KARTU_ASLI` — data flashcard (pertanyaan dan jawaban).
- Fungsi tampilan: `tampil()`, `bukaBelajar()`, `bukaDetail()`, `bukaFlashcard()`.

Untuk menambah materi baru, cukup tambahkan satu objek ke dalam array `MATERI`;
daftar tombol pada menu Belajar dibuat otomatis dari array tersebut.

Sumber materi: dokumen *Tata surya*.
