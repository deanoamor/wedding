import Image from "next/image";
import {
  Btn, CtaSection, SiteFooter, SiteHeader, waCheck, waPaket,
} from "./shared";

const facts = [
  { v: "2011", l: "berdiri di Tapos, Depok" },
  { v: "500+", l: "pernikahan ditangani" },
  { v: "1 tim", l: "tanpa outsource" },
  { v: "35 rb", l: "pengikut Instagram" },
];

const pakets = [
  {
    name: "Paket Favorite",
    porsi: "500 porsi (± 250 undangan)",
    lines: [
      "400 buffet utama + 100 buffet keluarga",
      "Gubukan: bakso, siomay, es krim",
      "Pelaminan adat, rias & busana akad + resepsi",
      "Dokumentasi, MC + bonus undangan digital",
    ],
    price: "Rp 38.500.000",
    img: "/images/home/paket-favorite.jpg",
  },
  {
    name: "Paket Exclusive",
    porsi: "800 porsi (± 400 undangan)",
    lines: [
      "700 buffet utama + 100 buffet keluarga",
      "Gubukan: bakso malang, pempek, sate, zuppa",
      "Pelaminan, rias, dokumentasi, MC + organ tunggal",
      "Bonus menu akad Lontong Cap Gomeh + undangan digital",
    ],
    price: "Rp 62.000.000",
    img: "/images/home/paket-exclusive.jpg",
  },
];

const layanan = [
  { n: "Wedding Organizer", d: "Koordinasi dari persiapan sampai hari-H", img: "/images/home/tile-wo.jpg" },
  { n: "Catering & Gubukan", d: "Prasmanan halal + live station", img: "/images/home/tile-catering.jpg" },
  { n: "Dekorasi Pelaminan", d: "Pelaminan adat & modern", img: "/images/home/tile-dekor.jpg" },
  { n: "Rias & Busana Pengantin", d: "Rias dan busana adat", img: "/images/home/tile-rias.jpg" },
  { n: "Dokumentasi Foto & Video", d: "Album, video, file master", img: "/images/home/tile-dok.jpg" },
  { n: "MC & Hiburan", d: "MC, organ tunggal, penyanyi", img: "/images/home/tile-mc.jpg" },
  { n: "Sewa Tenda", d: "Tenda untuk acara di rumah", img: "/images/home/tile-tenda.jpg" },
  { n: "Undangan Digital", d: "8 desain, link per tamu", img: "/images/home/tile-undangan.jpg" },
];

const galeri = [
  { img: "/images/home/gal-1.jpg", alt: "Pengantin adat Jawa di antara rangkaian bunga" },
  { img: "/images/home/gal-2.jpg", alt: "Pengantin adat Koto Gadang" },
  { img: "/images/home/gal-3.jpg", alt: "Pengantin adat Jawa berbusana marun" },
  { img: "/images/home/gal-4.jpg", alt: "Tari penyambutan pengantin" },
  { img: "/images/home/gal-5.jpg", alt: "Gerbang bunga pelaminan" },
];

const hidangan = [
  { img: "/images/home/hid-1.jpg", alt: "Prasmanan" },
  { img: "/images/home/hid-2.jpg", alt: "Sate ayam" },
  { img: "/images/home/hid-3.jpg", alt: "Hidangan Indonesia" },
];

const testi = [
  {
    q: "Pelaminan Minangnya lengkap dan sesuai adat. Orang tua kami yang dari Padang sampai terharu.",
    by: "Putri Ayu Lestari & Ahmad Syahrul Ramadhan · Minang, Tapos · 800 tamu",
    img: "/images/home/testi-1.jpg",
  },
  {
    q: "Makanannya cukup sampai akhir acara, keluarga besar banyak yang nambah. Timnya sabar sekali.",
    by: "Ibu Sari, ibu dari Rina · Sunda, Cibubur · 600 tamu",
    img: "/images/home/testi-2.jpg",
  },
  {
    q: "Dari akad sampai resepsi semuanya diurus. Kami tinggal duduk di pelaminan.",
    by: "Dewi & Bagas · Jawa, Bagas Raya · 500 tamu",
    img: "/images/home/testi-3.jpg",
  },
];

const langkah = [
  ["Chat WhatsApp", "Cek tanggal & tanya paket"],
  ["Konsultasi", "Ketemu di kantor/galeri atau online"],
  ["DP 30%", "Min. Rp 3.000.000, tanggal terkunci"],
  ["H-14", "Batas perubahan & tambahan"],
  ["H-7", "Pelunasan 70%"],
];

export function Home() {
  return (
    <div className="hm">
      {/* 01 Hero */}
      <section className="hm-hero" id="hero">
        <Image src="/images/home/hero.jpg" alt="" fill priority sizes="100vw" className="hm-cover" />
        <div className="hm-hero-shade" />
        <SiteHeader />
        <div className="hm-hero-body">
          <h1 className="hm-h1">Hari istimewamu, tenang bersama kami</h1>
          <div className="hm-actions">
            <Btn href={waCheck} variant="light">Cek tanggal via WhatsApp</Btn>
            <Btn href="/paket-harga" variant="ghost" external={false}>Lihat paket &amp; harga</Btn>
          </div>
        </div>
      </section>

      {/* 02 Intro & angka */}
      <section className="hm-sec hm-intro">
        <h2 className="hm-h-xl">Satu tim, dari akad<br />sampai resepsi</h2>
        <p className="hm-lead">
          Catering halal, dekorasi, rias &amp; busana, dokumentasi sampai tenda, diurus satu tim sendiri.
          Berpengalaman adat Sunda, Jawa, Minang, dan Betawi.
        </p>
        <hr className="hm-rule" />
        <dl className="hm-facts">
          {facts.map((f) => (
            <div key={f.v}>
              <dt>{f.v}</dt>
              <dd>{f.l}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* 03 Paket */}
      <section className="hm-sec hm-dark" id="paket">
        <div className="hm-head">
          <h2 className="hm-h-lg">Paket pernikahan</h2>
          <p className="hm-sub hm-sub-dark">Harga mulai dari, bisa disesuaikan dengan budget Anda</p>
        </div>
        <div className="hm-paket">
          {pakets.map((p) => (
            <article key={p.name} className="hm-paket-card">
              <Image src={p.img} alt="" fill sizes="(max-width: 900px) 100vw, 640px" className="hm-cover" />
              <div className="hm-paket-shade" />
              <div className="hm-paket-body">
                <h3 className="hm-h-md">{p.name}</h3>
                <p className="hm-paket-porsi">{p.porsi}</p>
                <ul>
                  {p.lines.map((l) => <li key={l}>{l}</li>)}
                </ul>
                <hr className="hm-rule-light" />
                <div className="hm-paket-bottom">
                  <div>
                    <p className="hm-paket-porsi">Mulai dari</p>
                    <p className="hm-price">{p.price}</p>
                  </div>
                  <Btn href={waPaket(p.name)}>Tanya paket</Btn>
                </div>
              </div>
            </article>
          ))}
        </div>
        <Btn href="/kirim-detail" variant="line" external={false}>Sudah punya rencana? Kirim detail &amp; budget</Btn>
      </section>

      {/* 04 Layanan */}
      <section className="hm-sec" id="layanan">
        <div className="hm-head">
          <h2 className="hm-h-lg">Layanan kami</h2>
          <p className="hm-sub">Bisa dipesan satuan atau dalam paket</p>
        </div>
        <div className="hm-tiles">
          {layanan.map((l) => (
            <figure key={l.n} className="hm-tile">
              <div className="hm-tile-img">
                <Image src={l.img} alt={l.n} fill sizes="(max-width: 900px) 50vw, 308px" className="hm-cover" />
              </div>
              <figcaption>
                <h3>{l.n}</h3>
                <p>{l.d}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <Btn href="/layanan" variant="outline" external={false}>Semua layanan</Btn>
      </section>

      {/* 05 Galeri */}
      <section className="hm-sec" id="galeri">
        <div className="hm-head hm-head-gal">
          <h2 className="hm-h-lg">Hasil kerja kami</h2>
          <div className="hm-filter" aria-hidden="true">
            {["Semua", "Sunda", "Jawa", "Minang", "Betawi", "Nasional"].map((c) => (
              <span key={c}>{c}</span>
            ))}
          </div>
        </div>
        <div className="hm-gal">
          <div className="hm-gal-row">
            {galeri.slice(0, 2).map((g, i) => (
              <div key={g.img} className={`hm-gal-i hm-gal-r1-${i}`}>
                <Image src={g.img} alt={g.alt} fill sizes="(max-width: 900px) 100vw, 800px" className="hm-cover" />
              </div>
            ))}
          </div>
          <div className="hm-gal-row">
            {galeri.slice(2).map((g) => (
              <div key={g.img} className="hm-gal-i hm-gal-r2">
                <Image src={g.img} alt={g.alt} fill sizes="(max-width: 900px) 100vw, 416px" className="hm-cover" />
              </div>
            ))}
          </div>
        </div>
        <Btn href="/galeri" variant="outline" external={false}>Lihat galeri lengkap</Btn>
      </section>

      {/* 06 Hidangan */}
      <section className="hm-sec hm-beige hm-hidangan">
        <div className="hm-hid-top">
          <div className="hm-hid-text">
            <p className="hm-eyebrow">Catering</p>
            <h2 className="hm-h-lg">Menu prasmanan dan gubukan</h2>
            <p className="hm-menu-list">
              Soto Betawi · Sate ayam · Bakso Malang · Siomay · Pempek · Zuppa soup · Es krim
            </p>
          </div>
          <Btn href={waPaket("menu catering")} variant="outline">Lihat menu</Btn>
        </div>
        <div className="hm-hid-img">
          {hidangan.map((h) => (
            <div key={h.img} className={`hm-hid-i hm-hid-${hidangan.indexOf(h)}`}>
              <Image src={h.img} alt={h.alt} fill sizes="(max-width: 900px) 100vw, 527px" className="hm-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* 07 Testimoni */}
      <section className="hm-sec hm-testi">
        {testi.map((t) => (
          <figure key={t.by} className="hm-banner">
            <Image src={t.img} alt="" fill sizes="(max-width: 900px) 100vw, 1280px" className="hm-cover" />
            <div className="hm-banner-shade" />
            <blockquote>“{t.q}”</blockquote>
            <figcaption>{t.by}</figcaption>
          </figure>
        ))}
      </section>

      {/* 08 Cara pesan */}
      <section className="hm-sec hm-dark hm-steps-sec">
        <h2 className="hm-h-lg hm-left">Dari chat sampai hari-H</h2>
        <ol className="hm-steps">
          {langkah.map(([t, d], i) => (
            <li key={t}>
              <span className="hm-step-n">{i + 1}</span>
              <div>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 09 Tentang */}
      <section className="hm-sec hm-about" id="tentang">
        <div className="hm-about-text">
          <p className="hm-eyebrow">Tentang &amp; kunjungi</p>
          <h2 className="hm-h-lg">Tentang Boenda Ida Wedding</h2>
          <p className="hm-lead hm-left">
            Sejak 2011 kami menangani pernikahan di Depok dan sekitarnya dengan satu tim sendiri:
            catering, dekorasi, rias, dokumentasi sampai MC.
          </p>
          <iframe
            title="Peta lokasi Boenda Ida Wedding"
            className="hm-map"
            loading="lazy"
            src="https://www.google.com/maps?q=Jl.+Jatijajar+II+Gg.+Sawo+Tapos+Depok&output=embed"
          />
          <p className="hm-addr">
            Kantor: Jl. Jatijajar II Gg. Sawo RT.03/08, Tapos, Depok<br />
            Galeri: Permata Cimanggis, Cluster Kumala Blok B1/38<br />
            Senin–Sabtu, 09.00–17.00 WIB
          </p>
          <Btn href="https://maps.google.com/?q=Jl.+Jatijajar+II+Gg.+Sawo+Tapos+Depok" variant="outline">
            Buka di Google Maps
          </Btn>
        </div>
        <div className="hm-about-img">
          <Image src="/images/home/tentang.jpg" alt="Tim Boenda Ida bekerja" fill sizes="(max-width: 900px) 100vw, 664px" className="hm-cover" />
        </div>
      </section>

      <CtaSection />

      <SiteFooter />
    </div>
  );
}
