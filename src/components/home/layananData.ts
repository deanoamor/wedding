export type LayananDetail = {
  slug: string;
  nama: string;
  tile: string; // nama file foto di /images/home
  title: string;
  titleSmall?: boolean;
  sub: string;
  harga: string;
  hargaList?: string[];
  satuan?: string;
  poin: string[];
  fotos: string[];
  faq: { q: string; a: string }[];
  desc: string;
};

// Harga & isi layanan dari pemilik (Desember 2026). Foto masih sementara, dan FAQ masih
// template yang jawabannya perlu disesuaikan bersama pemilik.
export const layananList: LayananDetail[] = [
  {
    slug: "wedding-organizer",
    nama: "Wedding Organizer",
    tile: "tile-wo",
    title: "Wedding Organizer di Depok",
    sub: "Kami koordinasikan semuanya, dari persiapan sampai acara selesai, supaya keluarga bisa menikmati hari-H",
    harga: "Rp 5–10 juta",
    satuan: "Paling pas diambil dalam Paket Favorite / Exclusive. WO jarang dipesan terpisah dan tidak kami sarankan terpisah.",
    poin: [
      "Staf 5 orang",
      "Susunan acara",
      "Pengaturan prosesi adat",
      "Bride assistant laki-laki & perempuan",
      "Stopper",
      "Jaga tamu & tamu VIP",
      "Koordinasi dengan pihak keluarga",
      "Penanggung jawab acara",
      "Mengatur dokumentasi",
    ],
    fotos: ["tile-wo", "tile-rias", "tile-dekor", "tile-mc"],
    faq: [
      { q: "Berapa orang tim WO yang bertugas?", a: "5 orang staf, termasuk penanggung jawab acara." },
      { q: "Bisa pesan WO saja?", a: "Bisa ditanyakan, tapi tidak kami sarankan. WO bekerja paling baik kalau satu paket dengan dekorasi, catering, dan layanan kami yang lain." },
      { q: "Bisa untuk acara di rumah?", a: "Bisa. Susunan acara kami sesuaikan dengan lokasi dan ruang yang tersedia." },
    ],
    desc: "Wedding organizer di Depok: susunan acara, prosesi adat, bride assistant, jaga tamu, dan koordinasi keluarga.",
  },
  {
    slug: "catering-gubukan",
    nama: "Catering & Gubukan",
    tile: "tile-catering",
    title: "Catering Pernikahan di Depok",
    sub: "Prasmanan halal dengan 4 pilihan menu, dessert, dan gubukan. Patokan: 500 porsi untuk ± 250 undangan.",
    harga: "Mulai Rp 55.000 / porsi",
    hargaList: ["Menu A · Rp 55.000 / porsi", "Menu B · Rp 60.000 / porsi", "Menu C · Rp 70.000 / porsi", "Menu D · Rp 85.000 / porsi"],
    poin: [
      "Menu buffet: ayam, sapi, ikan",
      "Menu dessert: soft drink, buah, kue jajanan pasar",
      "Gubukan",
      "Sarapan pagi",
    ],
    fotos: ["tile-catering", "tile-dekor", "tile-wo", "tile-mc"],
    faq: [
      { q: "500 porsi untuk berapa undangan?", a: "Patokan kami: 1 undangan = 2 orang, jadi 500 porsi cukup untuk ± 250 undangan." },
      { q: "Menunya bisa dipilih?", a: "Bisa. Ada Menu A, B, C, dan D dengan isi dan harga per porsi yang berbeda. Minta brosurnya lewat WhatsApp." },
      { q: "Kalau porsi paket dikurangi, harganya bagaimana?", a: "Harga paket dengan porsi yang dikurangi kami hitung ulang tersendiri. Kirim jumlah porsi Anda lewat WhatsApp untuk penawarannya." },
    ],
    desc: "Catering pernikahan halal di Depok: prasmanan 4 pilihan menu mulai Rp 55.000 per porsi, dessert, dan gubukan.",
  },
  {
    slug: "dekorasi-pelaminan",
    nama: "Dekorasi Pelaminan",
    tile: "tile-dekor",
    title: "Dekorasi Pelaminan di Depok",
    sub: "Dekorasi pelaminan adat atau nasional, untuk acara di rumah maupun di gedung.",
    harga: "Mulai Rp 15 juta",
    hargaList: ["Rumah · Rp 15–25 juta", "Gedung · Rp 30–50 juta (harga rata-rata)"],
    poin: [
      "Pelaminan",
      "Mini garden",
      "Dekorasi jalan",
      "Standing flower",
      "Wedding gate & welcome gate",
      "Mirror",
      "Dekorasi buffet",
      "Dekorasi dessert",
      "Dekorasi photobooth",
      "Aisle",
      "Dekorasi meja penerima tamu",
      "Dekorasi area musik",
      "Gazebo",
      "Pergola jalan",
    ],
    fotos: ["tile-dekor", "tile-tenda", "tile-rias", "tile-wo"],
    faq: [
      { q: "Apa bedanya dekorasi rumah dan gedung?", a: "Item dan skalanya menyesuaikan lokasi. Kirim lokasi acara Anda lewat WhatsApp, kami kirimkan daftar lengkapnya." },
      { q: "Adat apa saja yang tersedia?", a: "Sunda, Betawi, Jawa, Padang, Batak, Mandailing/Tapanuli, Aceh, dan nasional." },
      { q: "Bisa request warna?", a: "Kirim warna atau contoh dekorasi yang Anda suka, kami cek dan sesuaikan." },
    ],
    desc: "Dekorasi pelaminan adat dan nasional di Depok: rumah mulai Rp 15 juta, gedung mulai Rp 30 juta.",
  },
  {
    slug: "rias-busana-pengantin",
    nama: "Rias & Busana Pengantin",
    tile: "tile-rias",
    title: "Rias & Busana Pengantin Adat",
    sub: "Rias dan busana untuk pengantin, ibu hajat, pagar ayu, dan among tamu.",
    harga: "Mulai Rp 6.000.000",
    hargaList: ["Pengantin saja + busana · Rp 6.000.000", "Paket lengkap + busana · Rp 8.500.000", "Tambahan rias pagar ayu & among tamu · Rp 2.500.000"],
    poin: ["Pengantin", "Ibu hajat", "Pagar ayu", "Among tamu"],
    fotos: ["tile-rias", "tile-dok", "tile-wo", "tile-dekor"],
    faq: [
      { q: "Sudah termasuk busana?", a: "Sudah. Harga rias pengantin dan paket lengkap termasuk busana." },
      { q: "Adat apa saja yang tersedia?", a: "Tanyakan adat Anda lewat WhatsApp, kami kirimkan pilihan rias dan busananya." },
      { q: "Bisa tambah rias untuk keluarga?", a: "Bisa. Sebutkan jumlah orangnya lewat WhatsApp, kami hitungkan tambahannya." },
    ],
    desc: "Rias dan busana pengantin di Depok mulai Rp 6 juta: pengantin, ibu hajat, pagar ayu, dan among tamu.",
  },
  {
    slug: "dokumentasi-foto-video",
    nama: "Dokumentasi Foto & Video",
    tile: "tile-dok",
    title: "Dokumentasi Foto & Video Pernikahan",
    titleSmall: true,
    sub: "Foto dan video hari pernikahan Anda, lengkap dengan album, video cinematic, dan softcopy.",
    harga: "Mulai Rp 2.000.000",
    hargaList: ["Foto saja · Rp 2.000.000", "Foto + video · Rp 3.500.000"],
    poin: ["Foto", "Video", "Album", "Kolase", "Video cinematic", "File softcopy"],
    fotos: ["tile-dok", "tile-rias", "tile-mc", "tile-dekor"],
    faq: [
      { q: "Bisa foto saja tanpa video?", a: "Bisa. Foto saja Rp 2.000.000, foto + video Rp 3.500.000." },
      { q: "Kapan hasilnya jadi?", a: "Waktu pengerjaan kami informasikan saat pemesanan." },
      { q: "Dapat file-nya?", a: "Ya, file softcopy termasuk. Cara penyerahannya kami sampaikan saat pemesanan." },
    ],
    desc: "Dokumentasi foto dan video pernikahan di Depok mulai Rp 2 juta: album, kolase, video cinematic, softcopy.",
  },
  {
    slug: "mc-hiburan",
    nama: "Musik & Hiburan",
    tile: "tile-mc",
    title: "Musik & Hiburan Pernikahan",
    sub: "Organ tunggal, band, atau campursari, lengkap dengan penyanyi dan sound system.",
    harga: "Mulai Rp 3.000.000",
    hargaList: ["Organ tunggal dangdut · Rp 3.000.000", "Organ tunggal pop · Rp 3.500.000", "Organ tunggal all round · Rp 3.500.000", "Band · ± Rp 6.000.000", "Campursari · Rp 5–15 juta, tergantung ukuran"],
    poin: ["Penyanyi", "Pemain musik", "Sound system", "Operator sound"],
    fotos: ["tile-mc", "tile-wo", "tile-dok", "tile-tenda"],
    faq: [
      { q: "Pilihan musiknya apa saja?", a: "Organ tunggal (dangdut, pop, atau all round), band, dan campursari." },
      { q: "Bisa request lagu?", a: "Kirim daftar lagu Anda sebelum acara, kami koordinasikan dengan pemain musiknya." },
      { q: "Berapa jam hiburannya?", a: "Durasi mengikuti susunan acara dan kami konfirmasi saat pemesanan." },
    ],
    desc: "Hiburan pernikahan di Depok mulai Rp 3 juta: organ tunggal, band, campursari, penyanyi, dan sound system.",
  },
  {
    slug: "sewa-tenda",
    nama: "Sewa Tenda",
    tile: "tile-tenda",
    title: "Sewa Tenda Pernikahan di Depok",
    sub: "Tenda dekorasi untuk acara di rumah, ukurannya menyesuaikan halaman Anda.",
    harga: "Rp 60.000 / m²",
    poin: ["Tenda dekorasi", "Ukuran menyesuaikan lokasi"],
    fotos: ["tile-tenda", "tile-dekor", "tile-catering", "tile-wo"],
    faq: [
      { q: "Harganya dihitung bagaimana?", a: "Per meter persegi, Rp 60.000 / m². Misalnya tenda 100 m² = Rp 6.000.000." },
      { q: "Perlu survei lokasi dulu?", a: "Kirim foto dan ukuran halaman lewat WhatsApp, kami bantu tentukan ukuran tendanya." },
      { q: "Berapa hari sebelum acara dipasang?", a: "Jadwal pemasangan kami atur bersama saat pemesanan." },
    ],
    desc: "Sewa tenda dekorasi pernikahan di Depok, Rp 60.000 per meter persegi.",
  },
  {
    slug: "undangan-digital",
    nama: "Undangan Digital",
    tile: "tile-undangan",
    title: "Undangan Pernikahan Digital",
    sub: "Undangan online yang siap dibagikan lewat WhatsApp. Bisa ditambah buku tamu digital di hari-H.",
    harga: "Rp 200.000",
    hargaList: ["Undangan digital · Rp 200.000", "Buku tamu digital (petugas + tablet) · Rp 1.000.000"],
    poin: ["8 pilihan desain", "Link pribadi untuk tiap tamu", "Ucapan & RSVP online", "Amplop digital & musik latar"],
    fotos: ["tile-undangan", "tile-rias", "tile-dok", "tile-wo"],
    faq: [
      { q: "Berapa lama jadinya?", a: "Waktu pengerjaan kami informasikan saat pemesanan." },
      { q: "Bisa ganti foto dan teks sendiri?", a: "Bisa. Kirim foto dan teks yang Anda inginkan, kami masukkan ke desain pilihan Anda." },
      { q: "Apa itu buku tamu digital?", a: "Pencatatan tamu di hari-H pakai tablet, dijaga petugas kami. Tambahan Rp 1.000.000." },
    ],
    desc: "Undangan pernikahan digital Rp 200 ribu, bisa ditambah buku tamu digital dengan petugas dan tablet.",
  },
];

export const bySlug = (s: string) => layananList.find((l) => l.slug === s);
