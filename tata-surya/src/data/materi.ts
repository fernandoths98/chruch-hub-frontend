import type { ImageSourcePropType } from 'react-native';

/**
 * Data materi belajar, diambil dari dokumen "Tata surya".
 */

export type Materi = {
  id: string;
  nama: string;
  ikon: string;
  /** Gambar yang tampil di atas penjelasan. Belum semua materi punya gambar. */
  gambar?: ImageSourcePropType;
  fakta: string[];
  isi: string[];
};

export const MATERI: Materi[] = [
  {
    id: 'tata-surya',
    nama: 'Tata Surya',
    ikon: '🌌',
    gambar: require('../assets/materi/tata-surya.jpg'),
    fakta: [
      'Pusat tata surya: Matahari',
      'Jumlah planet: 8 planet',
      'Anggota: planet, satelit, asteroid, komet',
    ],
    isi: [
      'Tata Surya adalah sistem yang terdiri dari Matahari sebagai pusatnya, lalu dikelilingi oleh planet-planet, satelit, asteroid, komet dan benda langit lainnya. Semua benda ini bergerak mengelilingi Matahari karena tertarik oleh gravitasi.',
      'Matahari sebagai Pusat Tata Surya. Matahari adalah bintang tunggal sekaligus objek terbesar di pusat tata surya. Ia berfungsi sebagai sumber cahaya dan panas yang sangat penting bagi kehidupan di Bumi. Tanpa Matahari, suhu akan terlalu dingin dan tidak ada energi yang dapat mendukung makhluk hidup. Matahari merupakan bola plasma panas raksasa dengan diameter sekitar 1,39 juta km, atau kira-kira 109 kali diameter Bumi. Tersusun terutama dari hidrogen dan helium, Matahari memancarkan energi melalui reaksi fusi nuklir di intinya. Gravitasinya yang kuat menjaga seluruh planet tetap berada pada orbit masing-masing, sehingga tata surya dapat berjalan dengan stabil. Selain itu, Matahari menyumbang lebih dari 99% massa seluruh tata surya, memiliki suhu permukaan sekitar 5.500°C, dan memerlukan 8 menit 20 detik bagi cahayanya untuk mencapai Bumi.',
      'Planet-Planet dalam Tata Surya. Kedelapan planet di tata surya dibagi menjadi dua kelompok berdasarkan komposisinya: planet dalam (terestrial atau berbatu) dan planet luar (raksasa gas dan es). Urutan planet dari yang terdekat dengan Matahari adalah: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, dan Neptunus.',
    ],
  },
  {
    id: 'matahari',
    nama: 'Matahari',
    ikon: '☀️',
    gambar: require('../assets/materi/matahari.jpg'),
    fakta: [
      'Diameter: ± 1,4 juta km',
      'Suhu permukaan: ± 5.500 °C',
      'Massa: 333.000 kali massa Bumi',
    ],
    isi: [
      'Matahari adalah pusat tata surya dan sumber utama energi bagi semua planet dan benda langit di sekitarnya. Matahari berputar pada porosnya dan dikelilingi oleh planet. Matahari terbentuk sekitar 4,5 miliar tahun lalu dari runtuhan awan gas dan debu raksasa akibat tarikan gravitasi.',
      'Matahari berbentuk bola gas yang sangat panas dan berpijar dengan temperatur permukaan sekitar 5.500 derajat Celcius. Akibatnya, planet terdekat yaitu Merkurius dan Venus menjadi sangat panas. Panas matahari yang sampai ke bumi tidak terlalu tinggi karena jaraknya yang sangat jauh.',
      'Di dalamnya terdapat hidrogen dan helium yang bercampur dengan oksigen, karbon, dan neon. Diameter matahari sekitar 1,4 juta kilometer, dan massanya 333.000 kali lipat massa Bumi. Gravitasi matahari yang kuat mengikat semua anggota tata surya dan membuat mereka bergerak dalam orbitnya masing-masing.',
    ],
  },
  {
    id: 'merkurius',
    nama: 'Merkurius',
    ikon: '🪨',
    gambar: require('../assets/materi/merkurius.jpg'),
    fakta: [
      'Planet terkecil dan terdekat dari Matahari',
      'Kala revolusi: 87,79 hari',
      'Tidak memiliki satelit alami',
    ],
    isi: [
      'Merkurius merupakan planet terkecil di Tata Surya sekaligus yang terdekat dari Matahari. Seperti halnya Venus, Merkurius tidak memiliki satelit alami dan asal usul dinamainya dari dewa perdagangan, perjalanan, dan utusan para dewa dalam mitologi Romawi. Periode revolusi planet ini merupakan yang terpendek dari semua planet di Tata Surya, yakni 87,79 hari.',
      'Seperti halnya Venus, Merkurius merupakan planet inferior yang letak orbitnya berada di sebelah dalam orbit Bumi, dan ketika diamati dari Bumi, jarak sudutnya dari Matahari tidak pernah melebihi 28°. Karena jarak yang dekat dengan Matahari, planet ini hanya dapat dilihat di dekat ufuk barat setelah matahari terbenam atau ufuk timur sebelum matahari terbit, atau biasanya ketika suasana remang.',
      'Merkurius akan tampak seperti bintang yang terang jika diamati pada waktu tersebut, tetapi sering kali jauh lebih sulit untuk diamati daripada Venus. Jika diamati dari teleskop, Merkurius akan menampilkan serangkaian fase yang mirip dengan fase Venus dan Bulan, ketika bergerak di orbit bagian dalamnya yang relatif terhadap Bumi dan terjadi berulang dalam satu siklus sinodiknya, yakni sekitar 116 hari.',
    ],
  },
  {
    id: 'venus',
    nama: 'Venus',
    ikon: '🌟',
    gambar: require('../assets/materi/venus.jpg'),
    fakta: [
      'Kala revolusi: 224,7 hari Bumi',
      'Dijuluki "bintang kejora"',
      'Tidak memiliki satelit alami',
    ],
    isi: [
      'Venus adalah planet terdekat kedua dari Matahari setelah Merkurius. Planet ini mengorbit Matahari selama 224,7 hari Bumi. Venus tidak memiliki satelit alami dan dinamai dari dewi cinta dan kecantikan dalam mitologi Romawi.',
      'Setelah Bulan, planet ini menjadi objek alami tercerah di langit malam, dengan magnitudo tampak sebesar −4,6 yang cukup cerah untuk menghasilkan bayangan. Venus merupakan planet inferior dengan sudut elongasi yang mencapai 47,8°.',
      'Penampakan planet seperti bintang yang sangat cerah di langit malam ini membuat Venus dijuluki sebagai "bintang kejora". Venus paling mudah terlihat pada saat-saat sebelum matahari terbit atau setelah matahari terbenam, sehingga Venus juga dijuluki sebagai "bintang fajar/timur" atau "bintang senja".',
    ],
  },
  {
    id: 'bumi',
    nama: 'Bumi',
    ikon: '🌍',
    gambar: require('../assets/materi/bumi.jpg'),
    fakta: [
      'Planet ketiga dari Matahari',
      'Dijuluki "Planet Biru"',
      'Lebih dari 70% permukaannya adalah air',
    ],
    isi: [
      'Bumi adalah planet terdekat ketiga dari Matahari yang merupakan planet terpadat dan terbesar kelima dari delapan planet dalam Tata Surya. Bumi juga merupakan planet terbesar dari empat planet kebumian di Tata Surya. Bumi memiliki julukan "Planet Biru".',
      'Bumi terbentuk sekitar 4,54 miliar tahun yang lalu, dan kehidupan sudah muncul di permukaannya paling tidak sekitar 3,5 miliar tahun yang lalu. Biosfer Bumi kemudian secara perlahan mengubah atmosfer dan kondisi fisik dasar lainnya, yang memungkinkan terjadinya perkembangbiakan organisme serta pembentukan lapisan ozon, yang bersama medan magnet Bumi menghalangi radiasi surya berbahaya dan mengizinkan makhluk hidup mikroskopis untuk berkembang biak dengan aman di daratan. Sifat fisik, sejarah geologi, dan orbit Bumi memungkinkan kehidupan untuk bisa terus bertahan.',
      'Litosfer Bumi terbagi menjadi beberapa segmen kaku, atau lempeng tektonik, yang mengalami pergerakan di seluruh permukaan Bumi selama jutaan tahun. Lebih dari 70% permukaan Bumi ditutupi oleh air, dan sisanya terdiri dari benua dan pulau-pulau yang memiliki banyak danau dan sumber air lainnya.',
    ],
  },
  {
    id: 'mars',
    nama: 'Mars',
    ikon: '🔴',
    fakta: [
      'Dijuluki "planet merah"',
      'Olympus Mons: gunung tertinggi di Tata Surya',
      'Valles Marineris: lembah terbesar di Tata Surya',
    ],
    isi: [
      'Mars adalah planet terdekat keempat dari Matahari. Asal usul namanya diambil dari nama dewa perang dalam Mitologi Romawi, Mars. Planet ini sering dijuluki sebagai "planet merah" karena tampak dari jauh berwarna kemerah-kemerahan. Hal ini disebabkan oleh keberadaan besi oksida di permukaan planet Mars.',
      'Mars adalah planet bebatuan dengan atmosfer yang tipis. Di permukaan Mars terdapat kawah, gunung berapi, lembah, gurun, dan tudung es. Periode rotasi dan siklus musim Mars mirip dengan Bumi.',
      'Di Mars berdiri Olympus Mons, gunung tertinggi di Tata Surya, dan Valles Marineris, lembah terbesar di Tata Surya. Selain itu, di belahan utara terdapat cekungan Borealis yang meliputi 40% permukaan Mars.',
    ],
  },
  {
    id: 'jupiter',
    nama: 'Jupiter',
    ikon: '🟠',
    fakta: [
      'Planet terbesar di Tata Surya',
      'Kala revolusi: ± 11,86 tahun Bumi',
      'Rotasi tercepat: hanya ± 10 jam',
    ],
    isi: [
      'Jupiter merupakan planet kelima dari Matahari dan planet terbesar di seluruh sistem Tata Surya. Dikategorikan sebagai raksasa gas (gas giant), Jupiter tidak memiliki permukaan padat dan memiliki massa yang sangat masif — bahkan lebih dari dua kali lipat gabungan massa seluruh planet lainnya. Komposisi utamanya didominasi oleh gas hidrogen dan helium, dengan lapisan mantel hidrogen cair bertekanan tinggi yang menyelimuti inti padat berbentuk batuan dan logam di bagian dalamnya.',
      'Ciri khas paling terkenal dari Jupiter adalah keberadaan Great Red Spot (Bintik Merah Raksasa), yaitu sebuah badai angin raksasa berputar yang ukurannya lebih besar dari planet Bumi dan telah berlangsung selama ratusan tahun.',
      'Meskipun membutuhkan waktu sekitar 11,86 tahun Bumi untuk mengelilingi Matahari, Jupiter memiliki kala rotasi paling cepat di Tata Surya, yaitu hanya sekitar 10 jam untuk satu kali putaran pada porosnya. Hingga saat ini, Jupiter diketahui memiliki lebih dari 90 satelit alami, termasuk empat satelit terbesar yang dikenal sebagai Satelit Galilean: Io, Europa, Ganymede (satelit terbesar di Tata Surya), dan Callisto.',
    ],
  },
  {
    id: 'saturnus',
    nama: 'Saturnus',
    ikon: '🪐',
    fakta: [
      'Punya sistem cincin paling megah',
      'Massa jenis paling rendah di Tata Surya',
      'Kala revolusi: ± 29,5 tahun Bumi',
    ],
    isi: [
      'Saturnus merupakan planet keenam dari Matahari dan dikenal sebagai planet terbesar kedua di Tata Surya setelah Jupiter. Dikategorikan sebagai raksasa gas (gas giant), Saturnus tidak memiliki permukaan yang padat, melainkan tersusun atas gas hidrogen dan helium yang melingkupi mantel cairan serta inti kecil berbatu dan logam. Uniknya, Saturnus adalah planet dengan massa jenis paling rendah di Tata Surya — bahkan lebih rendah dari massa jenis air — sehingga secara teori planet ini akan mengapung jika diletakkan di atas lautan yang cukup besar.',
      'Ciri khas utama yang paling mempesona dari Saturnus adalah sistem cincinnya yang sangat megah, jelas, dan membentang luas. Cincin ini tidak padat, melainkan terdiri dari miliaran bongkahan es, debu, dan batuan kecil yang berputar mengelilingi planet dalam orbit yang teratur.',
      'Membutuhkan waktu sekitar 29,5 tahun Bumi untuk sekali mengelilingi Matahari, Saturnus kini diketahui memiliki lebih dari 140 satelit alami. Satelit utamanya yang paling terkenal adalah Titan, satu-satunya satelit di Tata Surya yang memiliki atmosfer tebal serta danau cairan metana di permukaannya.',
    ],
  },
  {
    id: 'uranus',
    nama: 'Uranus',
    ikon: '🔵',
    fakta: [
      'Kemiringan poros ± 98° (seperti menggelinding)',
      'Atmosfer terdingin: hingga -224 °C',
      'Kala revolusi: 84 tahun Bumi',
    ],
    isi: [
      'Uranus merupakan planet ketujuh dari Matahari yang dikategorikan sebagai raksasa es (ice giant) di dalam sistem Tata Surya. Planet ini tidak memiliki permukaan padat, melainkan tersusun atas atmosfer luar yang didominasi gas hidrogen dan helium, lapisan mantel tebal berupa fluida es (air, amonia, dan metana), serta inti kecil berbatu di bagian pusatnya. Kandungan gas metana pada atmosfer Uranus menyerap cahaya merah dari Matahari dan memantulkan warna biru-hijau, sehingga memberikan tampilan warna toska yang khas saat diamati.',
      'Salah satu keunikan paling menonjol dari Uranus adalah kemiringan poros rotasinya yang sangat ekstrem hingga mencapai sekitar 98 derajat, sehingga planet ini terlihat mengelilingi Matahari dengan posisi seolah-olah menggelinding di lintasan orbitnya.',
      'Dikenal sebagai planet dengan atmosfer terdingin di Tata Surya, suhu di Uranus bisa merosot hingga -224°C dengan waktu revolusi mencapai 84 tahun Bumi. Hingga kini, Uranus diketahui memiliki 27 satelit alami, seperti Titania, Oberon, dan Miranda, serta memiliki sistem cincin tipis yang melingkarinya.',
    ],
  },
  {
    id: 'neptunus',
    nama: 'Neptunus',
    ikon: '🔷',
    fakta: [
      'Planet terjauh dari Matahari',
      'Angin tercepat: lebih dari 2.000 km/jam',
      'Kala revolusi: 165 tahun Bumi',
    ],
    isi: [
      'Neptunus merupakan planet kedelapan sekaligus planet yang lokasinya paling jauh dari Matahari dalam sistem Tata Surya kita. Sebagai planet yang dikategorikan sebagai raksasa es (ice giant), Neptunus tidak memiliki permukaan padat yang bisa dipijaki, melainkan terdiri dari lapisan luar atmosfer bermaterial hidrogen, helium, dan metana, mantel tengah berupa campuran cairan es tebal bertekanan tinggi, serta inti kecil berbatu dan besi. Karena posisinya yang berada di batas paling luar Tata Surya utama, planet ini membutuhkan waktu hingga 165 tahun Bumi hanya untuk menyelesaikan satu kali putaran mengelilingi Matahari.',
      'Warna biru tua pekat yang menjadi ciri khas Neptunus dihasilkan dari kandungan gas metana di atmosfernya yang menyerap gelombang cahaya merah.',
      'Berada sangat jauh dari pancaran radiasi Matahari membuat suhu rata-rata permukaannya sangat dingin mencapai -214°C, sekaligus memicu iklim ekstrem berupa angin badai tercepat di Tata Surya dengan kecepatan melebihi 2.000 km/jam. Hingga saat ini, Neptunus diketahui memiliki 16 satelit alami, dengan Triton sebagai satelit terbesarnya yang unik karena berorbit secara retrograde atau berlawanan arah dengan putaran rotasi planet induknya.',
    ],
  },
  {
    id: 'bulan',
    nama: 'Bulan',
    ikon: '🌕',
    gambar: require('../assets/materi/bulan.jpg'),
    fakta: [
      'Satu-satunya satelit alami Bumi',
      'Kala revolusi dan rotasi: ± 27,3 hari',
      'Menyebabkan pasang surut air laut',
    ],
    isi: [
      'Bulan merupakan satu-satunya satelit alami yang dimiliki oleh Bumi sekaligus benda langit paling terang di langit malam. Sebagai satelit alami, Bulan berputar mengelilingi Bumi dalam waktu sekitar 27,3 hari (kala revolusi) dan berputar pada porosnya sendiri (kala rotasi) dalam durasi yang persis sama. Fenomena rotasi dan revolusi yang sinkron ini (synchronous rotation) menyebabkan permukaan Bulan yang menghadap ke Bumi selalu tampak sama dari waktu ke waktu.',
      'Tidak memiliki atmosfer untuk menahan panas atau menyaring pancaran sinar, permukaan Bulan sangat ekstrem dengan bentang alam berupa kawah-kawah bekas hantaman meteorit, dataran batuan vulkanik tua (maria), serta pegunungan tinggi. Warna terang Bulan yang kita lihat dari Bumi sebenarnya merupakan pantulan dari cahaya Matahari.',
      'Perubahan sudut antara Matahari, Bumi, dan Bulan saat Bulan mengelilingi Bumi menciptakan perubahan bentuk yang kita kenal sebagai fase-fase Bulan (mulai dari bulan baru, bulan sabit, separuh, purnama, hingga kembali lagi). Selain menerangi malam, gravitasi Bulan memiliki peran yang sangat vital bagi Bumi, seperti memicu fenomena pasang surut air laut dan menjaga stabilitas kemiringan sumbu rotasi Bumi.',
    ],
  },
  {
    id: 'galaksi',
    nama: 'Galaksi',
    ikon: '🌌',
    gambar: require('../assets/materi/galaksi.jpg'),
    fakta: [
      'Tata Surya berada di Galaksi Bima Sakti',
      '4 bentuk: spiral, spiral berpalang, elips, tak beraturan',
      'Andromeda berjarak 2,5 juta tahun cahaya',
    ],
    isi: [
      'Galaksi adalah sistem raksasa yang terikat oleh gaya gravitasi dan terdiri atas miliaran bintang, sisa-sisa bintang, gas, debu antarbintang, serta materi gelap. Di bagian pusat sebagian besar galaksi, biasanya terdapat lubang hitam supermasif yang bertindak sebagai pusat gravitasi utama penyeimbang seluruh anggota di dalamnya. Alam semesta menampung miliaran galaksi yang dipisahkan oleh ruang hampa yang sangat luas, di mana ukuran tiap galaksi bisa membentang hingga ratusan ribu tahun cahaya. Tata Surya kita sendiri terletak di dalam salah satu galaksi spiral yang dinamakan Galaksi Bima Sakti.',
      'Berdasarkan bentuk visualnya, galaksi terbagi menjadi empat kategori utama, yaitu galaksi spiral, galaksi spiral berpalang, galaksi elips, dan galaksi tidak beraturan. Galaksi spiral seperti Bima Sakti dan Andromeda memiliki bentuk piringan berputar dengan lengan-lengan yang melengkung melingkari intinya. Sementara itu, galaksi elips cenderung berbentuk bola lonjong dengan dominasi bintang-bintang tua, dan galaksi tidak beraturan memiliki bentuk acak yang umumnya terbentuk akibat dampak interaksi gravitasi atau tabrakan antargalaksi.',
      'Di masa depan, tepatnya dalam kurun waktu sekitar 4 hingga 5 miliar tahun mendatang, Galaksi Bima Sakti diprediksi akan bertabrakan dan bergabung dengan Galaksi Andromeda, tetangga terdekatnya yang berjarak 2,5 juta tahun cahaya.',
    ],
  },
  {
    id: 'asteroid',
    nama: 'Asteroid',
    ikon: '☄️',
    gambar: require('../assets/materi/asteroid.jpg'),
    fakta: [
      'Sebagian besar ada di antara Mars dan Jupiter',
      'Vesta: asteroid terbesar (± 530 km)',
      'Jumlah yang diketahui: ± 1.370.401',
    ],
    isi: [
      'Asteroid terkadang disebut dengan planet kecil, karena berasal dari sisa bongkahan batu langit dengan ukuran beragam dan tidak beraturan sisa pembentukan tata surya di 4,6 miliar tahun lalu. Sebagian besar asteroid dapat ditemukan di antara Mars dan Jupiter. Asteroid ini bergerombol membentuk gugusan menyerupai sabuk yang mengorbit matahari.',
      'Ukuran asteroid bervariasi dari Vesta, yang merupakan asteroid terbesar dengan diameter sekitar 329 mil (530 kilometer), hingga benda-benda yang berukuran kurang dari 33 kaki (10 meter). Total massa dari semua asteroid jika digabungkan adalah kurang dari massa Bulan Bumi.',
      'Jumlah asteroid yang diketahui saat ini setidaknya 1.370.401. Jumlah ini termasuk planet kerdil dan objek di Sabuk Kuiper.',
    ],
  },
];
