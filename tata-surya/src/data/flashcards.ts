/**
 * Data flashcard tanya-jawab, dirangkum dari materi tata surya.
 */

export type Flashcard = {
  emoji: string;
  tanya: string;
  jawab: string;
};

export const FLASHCARDS: Flashcard[] = [
  {
    emoji: '☀️',
    tanya: 'Apa pusat dari Tata Surya?',
    jawab: 'Matahari. Gravitasinya yang kuat menjaga semua planet tetap berada pada orbitnya masing-masing.',
  },
  {
    emoji: '🪐',
    tanya: 'Berapa jumlah planet di Tata Surya dan apa urutannya?',
    jawab: 'Ada 8 planet: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, dan Neptunus.',
  },
  {
    emoji: '☀️',
    tanya: 'Berapa suhu permukaan Matahari?',
    jawab: 'Sekitar 5.500 °C. Cahayanya butuh 8 menit 20 detik untuk sampai ke Bumi.',
  },
  {
    emoji: '🪨',
    tanya: 'Planet apa yang paling kecil dan paling dekat dengan Matahari?',
    jawab: 'Merkurius. Kala revolusinya paling pendek, yaitu 87,79 hari.',
  },
  {
    emoji: '🌟',
    tanya: 'Planet apa yang dijuluki "bintang kejora"?',
    jawab: 'Venus, karena tampak sangat cerah di langit menjelang pagi atau setelah matahari terbenam.',
  },
  {
    emoji: '🌍',
    tanya: 'Mengapa Bumi dijuluki "Planet Biru"?',
    jawab: 'Karena lebih dari 70% permukaan Bumi ditutupi oleh air.',
  },
  {
    emoji: '🔴',
    tanya: 'Mengapa Mars disebut planet merah?',
    jawab: 'Karena adanya besi oksida di permukaannya sehingga tampak kemerah-merahan.',
  },
  {
    emoji: '🏔️',
    tanya: 'Di mana letak gunung tertinggi di Tata Surya?',
    jawab: 'Olympus Mons di planet Mars. Di sana juga ada Valles Marineris, lembah terbesar di Tata Surya.',
  },
  {
    emoji: '🟠',
    tanya: 'Planet apa yang terbesar di Tata Surya?',
    jawab: 'Jupiter. Ciri khasnya adalah Great Red Spot, badai raksasa yang lebih besar dari Bumi.',
  },
  {
    emoji: '🪐',
    tanya: 'Planet apa yang punya cincin paling megah?',
    jawab: 'Saturnus. Cincinnya terdiri dari miliaran bongkahan es, debu, dan batuan kecil.',
  },
  {
    emoji: '🔵',
    tanya: 'Apa keunikan poros rotasi Uranus?',
    jawab: 'Kemiringannya sekitar 98°, sehingga Uranus seperti menggelinding saat mengelilingi Matahari.',
  },
  {
    emoji: '🔷',
    tanya: 'Planet apa yang paling jauh dari Matahari?',
    jawab: 'Neptunus, dengan kala revolusi 165 tahun Bumi dan angin tercepat lebih dari 2.000 km/jam.',
  },
  {
    emoji: '🌕',
    tanya: 'Berapa lama Bulan mengelilingi Bumi?',
    jawab: 'Sekitar 27,3 hari. Kala rotasinya sama persis, sehingga sisi Bulan yang menghadap Bumi selalu sama.',
  },
  {
    emoji: '🌊',
    tanya: 'Apa pengaruh gravitasi Bulan bagi Bumi?',
    jawab: 'Memicu pasang surut air laut dan menjaga stabilitas kemiringan sumbu rotasi Bumi.',
  },
  {
    emoji: '🌌',
    tanya: 'Tata Surya kita berada di galaksi apa?',
    jawab: 'Galaksi Bima Sakti, sebuah galaksi berbentuk spiral.',
  },
  {
    emoji: '☄️',
    tanya: 'Di mana sebagian besar asteroid berada?',
    jawab: 'Di sabuk asteroid, yaitu di antara orbit planet Mars dan Jupiter.',
  },
];
