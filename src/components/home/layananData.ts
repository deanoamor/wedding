export type LayananDetail = {
  slug: string;
  nama: string;
  tile: string; // nama file foto di /images/home
  title: string;
  titleSmall?: boolean;
  sub: string;
  harga: string;
  poin: string[];
  fotos: string[];
  faq: { q: string; a: string }[];
  desc: string;
};

// Teks, harga, dan foto dari Figma (frame "Layanan/<nama>").
// Jawaban FAQ di Figma hanya terisi untuk Wedding Organizer; sisanya ditulis sebagai
// jawaban umum dan perlu dicek pemilik.
export const layananList: LayananDetail[] = [
  {
    slug: "wedding-organizer",
    nama: "Wedding Organizer",
    tile: "tile-wo",
    title: "Wedding Organizer di Depok",
    sub: "Kami koordinasikan semuanya, dari rapat persiapan sampai acara selesai, supaya keluarga bisa menikmati hari-H",
    harga: "Mulai Rp 6.500.000",
    poin: [
      "Rapat teknis & susunan acara (rundown)",
      "Koordinator hari-H: 8 kru",
      "Pendamping pengantin & orang tua",
      "Briefing semua vendor, termasuk vendor dari luar",
    ],
    fotos: ["tile-wo", "tile-rias", "tile-dekor", "tile-mc"],
    faq: [
      { q: "500 porsi itu untuk berapa undangan?", a: "Patokan kami: 1 undangan = 2 orang, jadi 500 porsi cukup untuk ± 250 undangan" },
      { q: "Bisa untuk acara di rumah?", a: "Bisa. Tim kami menyesuaikan susunan acara dengan lokasi dan ruang yang tersedia." },
      { q: "Apa saja yang bisa disesuaikan?", a: "Susunan acara, jumlah kru, dan cakupan layanan bisa disesuaikan dengan kebutuhan dan budget Anda." },
    ],
    desc: "Wedding organizer di Depok: rapat teknis, rundown, koordinator hari-H, dan briefing vendor.",
  },
  {
    slug: "catering-gubukan",
    nama: "Catering & Gubukan",
    tile: "tile-catering",
    title: "Catering Pernikahan di Depok",
    sub: "Prasmanan halal dengan 4 pilihan menu dan gubukan live station. Patokan: 500 porsi untuk ± 250 undangan.",
    harga: "Mulai Rp 55.000 / porsi",
    poin: [
      "Pilihan Menu A, B, C atau D",
      "Gubukan: bakso, siomay, sate, zuppa soup, es krim",
      "Peralatan saji & pramusaji",
      "Tes rasa sebelum acara",
    ],
    fotos: ["tile-catering", "tile-dekor", "tile-wo", "tile-mc"],
    faq: [
      { q: "500 porsi untuk berapa undangan?", a: "Patokan kami: 1 undangan = 2 orang, jadi 500 porsi cukup untuk ± 250 undangan." },
      { q: "Ada tes rasa sebelum acara?", a: "Ada. Tes rasa dilakukan sebelum acara supaya Anda bisa memilih menu dengan yakin." },
      { q: "Bisa tambah gubukan di luar paket?", a: "Bisa. Hubungi kami lewat WhatsApp untuk pilihan gubukan tambahan dan harganya." },
    ],
    desc: "Catering pernikahan halal di Depok: prasmanan 4 pilihan menu dan gubukan live station.",
  },
  {
    slug: "dekorasi-pelaminan",
    nama: "Dekorasi Pelaminan",
    tile: "tile-dekor",
    title: "Dekorasi Pelaminan di Depok",
    sub: "Pelaminan adat Sunda, Jawa, Minang, Betawi atau modern, lengkap dengan bunga dan lorong masuk.",
    harga: "Mulai Rp 12.000.000",
    poin: [
      "Pelaminan adat atau modern",
      "Bunga segar & standing flower",
      "Gate & lorong masuk",
      "Mini garden (Paket Exclusive)",
    ],
    fotos: ["tile-dekor", "tile-tenda", "tile-rias", "tile-wo"],
    faq: [
      { q: "Bisa lihat contoh pelaminan di galeri kantor?", a: "Bisa. Galeri kami buka Senin–Sabtu, 09.00–17.00 WIB. Sebaiknya kabari kami lewat WhatsApp dulu." },
      { q: "Berapa lama pemasangan?", a: "Lama pemasangan tergantung ukuran dan jenis pelaminan. Kami konfirmasi jadwalnya saat pemesanan." },
      { q: "Bisa request warna?", a: "Bisa. Warna dan gaya pelaminan disesuaikan dengan keinginan Anda." },
    ],
    desc: "Dekorasi pelaminan adat dan modern di Depok, lengkap dengan bunga, gate, dan lorong masuk.",
  },
  {
    slug: "rias-busana-pengantin",
    nama: "Rias & Busana Pengantin",
    tile: "tile-rias",
    title: "Rias & Busana Pengantin Adat",
    sub: "Rias dan busana adat untuk akad dan resepsi, termasuk busana orang tua dan pagar ayu.",
    harga: "Mulai Rp 8.000.000",
    poin: [
      "Rias pengantin akad & resepsi",
      "Busana adat pengantin",
      "Busana orang tua: 2 pasang",
      "Pagar ayu & among tamu: 4 pasang",
    ],
    fotos: ["tile-rias", "tile-dok", "tile-wo", "tile-dekor"],
    faq: [
      { q: "Bisa fitting busana sebelum acara?", a: "Bisa. Fitting dijadwalkan sebelum hari acara, silakan tanyakan jadwalnya lewat WhatsApp." },
      { q: "Adat apa saja yang tersedia?", a: "Kami menangani adat Sunda, Jawa, Minang, dan Betawi. Tanyakan adat lain lewat WhatsApp." },
      { q: "Ada rias untuk keluarga?", a: "Busana orang tua sudah termasuk. Rias untuk keluarga lain bisa ditambahkan, tanyakan lewat WhatsApp." },
    ],
    desc: "Rias dan busana pengantin adat untuk akad dan resepsi, termasuk busana orang tua dan pagar ayu.",
  },
  {
    slug: "dokumentasi-foto-video",
    nama: "Dokumentasi Foto & Video",
    tile: "tile-dok",
    title: "Dokumentasi Foto & Video Pernikahan",
    titleSmall: true,
    sub: "Foto dan video dari akad sampai resepsi, dalam bentuk album cetak dan file digital.",
    harga: "Mulai Rp 7.500.000",
    poin: ["2 fotografer + 1 videografer", "Album cetak", "Video highlight", "Semua file master foto"],
    fotos: ["tile-dok", "tile-rias", "tile-mc", "tile-dekor"],
    faq: [
      { q: "Kapan hasilnya jadi?", a: "Waktu pengerjaan kami informasikan saat pemesanan, karena tergantung paket yang dipilih." },
      { q: "Bisa tambah sesi prewedding?", a: "Bisa. Sesi tambahan dihitung terpisah, tanyakan lewat WhatsApp." },
      { q: "File dikirim lewat apa?", a: "Semua file master foto diserahkan dalam bentuk digital. Cara pengirimannya kami sampaikan saat serah terima." },
    ],
    desc: "Dokumentasi foto dan video pernikahan di Depok: fotografer, videografer, album cetak, dan file master.",
  },
  {
    slug: "mc-hiburan",
    nama: "MC & Hiburan",
    tile: "tile-mc",
    title: "MC & Hiburan Pernikahan",
    sub: "MC untuk akad dan resepsi, organ tunggal, penyanyi dan sound system.",
    harga: "Mulai Rp 5.000.000",
    poin: ["MC akad & resepsi", "Organ tunggal", "Penyanyi", "Sound system"],
    fotos: ["tile-mc", "tile-wo", "tile-dok", "tile-tenda"],
    faq: [
      { q: "MC bisa bahasa daerah?", a: "Bisa. Sebutkan bahasa atau adat yang Anda inginkan saat memesan." },
      { q: "Bisa request lagu?", a: "Bisa. Daftar lagu bisa Anda kirim sebelum acara." },
      { q: "Berapa jam hiburan?", a: "Durasi hiburan mengikuti susunan acara dan kami konfirmasi saat pemesanan." },
    ],
    desc: "MC, organ tunggal, penyanyi, dan sound system untuk pernikahan di Depok.",
  },
  {
    slug: "sewa-tenda",
    nama: "Sewa Tenda",
    tile: "tile-tenda",
    title: "Sewa Tenda Pernikahan di Depok",
    sub: "Tenda dekorasi untuk acara di rumah, ukurannya menyesuaikan halaman Anda.",
    harga: "Harga menyesuaikan ukuran",
    poin: [
      "Tenda dekorasi + kain plafon",
      "Ukuran menyesuaikan halaman",
      "Lampu & kipas angin",
      "Pasang & bongkar oleh tim kami",
    ],
    fotos: ["tile-tenda", "tile-dekor", "tile-catering", "tile-wo"],
    faq: [
      { q: "Perlu survei lokasi dulu?", a: "Disarankan, supaya ukuran tenda pas dengan halaman Anda. Tanyakan jadwal survei lewat WhatsApp." },
      { q: "Berapa hari sebelum acara dipasang?", a: "Jadwal pemasangan kami atur bersama saat pemesanan." },
      { q: "Bisa sewa tenda saja tanpa paket?", a: "Bisa. Semua layanan kami bisa dipesan satuan." },
    ],
    desc: "Sewa tenda dekorasi untuk pernikahan di rumah, ukuran menyesuaikan halaman.",
  },
  {
    slug: "undangan-digital",
    nama: "Undangan Digital",
    tile: "tile-undangan",
    title: "Undangan Pernikahan Digital",
    sub: "Undangan online yang siap dibagikan lewat WhatsApp, dengan link pribadi untuk setiap tamu.",
    harga: "Mulai Rp 250.000",
    poin: ["8 pilihan desain", "Link pribadi untuk tiap tamu", "Buku tamu & RSVP", "Amplop digital & musik latar"],
    fotos: ["tile-undangan", "tile-rias", "tile-dok", "tile-wo"],
    faq: [
      { q: "Berapa lama jadinya?", a: "Waktu pengerjaan kami informasikan saat pemesanan." },
      { q: "Bisa ganti foto dan teks sendiri?", a: "Bisa. Kirim foto dan teks yang Anda inginkan, kami masukkan ke desain pilihan Anda." },
      { q: "Bisa dipesan tanpa paket?", a: "Bisa. Undangan digital bisa dipesan satuan." },
    ],
    desc: "Undangan pernikahan digital: 8 desain, link pribadi per tamu, buku tamu & RSVP.",
  },
];

export const bySlug = (s: string) => layananList.find((l) => l.slug === s);
