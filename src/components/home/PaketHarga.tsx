import Image from "next/image";
import { menuPackages } from "./menuData";
import { Faq, MenuTabs } from "./PaketClient";
import { Btn, CtaSection, SiteFooter, SiteHeader, waPaket } from "./shared";

const pakets = [
  {
    name: "Paket Favorite",
    porsi: "500 porsi (± 250 undangan)",
    price: "Rp 38.500.000",
    img: "/images/home/paket-favorite-2.jpg",
    rows: [
      "400 buffet utama + 100 buffet keluarga",
      "Gubukan: bakso, siomay @150 porsi, es krim 2 galon",
      "Dekor catering: buffet, dessert & VIP, initial nama",
      "Pelaminan adat 1 set + bunga, gazebo, standing flower",
      "Rias & busana akad + resepsi",
      "Pendamping 2, pagar ayu 4, among tamu 4",
      "Dokumentasi: album 10 sheet, video",
      "MC akad + resepsi",
    ],
    bonus: "Bonus: undangan digital + backdrop photobooth",
  },
  {
    name: "Paket Exclusive",
    porsi: "800 porsi (± 400 undangan)",
    price: "Rp 62.000.000",
    img: "/images/home/paket-exclusive-2.jpg",
    rows: [
      "700 buffet utama + 100 buffet keluarga",
      "Gubukan: bakso malang, siomay, pempek @200, sate ayam, zuppa soup @100, es krim 3 galon",
      "Dekor catering: buffet, dessert & VIP, initial nama",
      "Pelaminan adat 1 set + bunga, gazebo, standing flower",
      "Rias & busana akad + resepsi: pendamping 2, pagar ayu 4, among tamu 6",
      "Dokumentasi: album 10 sheet, video. MC akad + resepsi. Organ tunggal, sound & penyanyi",
    ],
    bonus: "Bonus: menu akad Lontong Cap Gomeh 100 porsi + undangan digital + backdrop photobooth",
  },
];

const menuA = [
  ["Nasi putih", "Nasi goreng", "Sup ayam kimlo", "Capcay", "Ayam rica-rica", "Beef teriyaki"],
  ["Asinan Jakarta", "Kerupuk", "Aneka puding", "Snack", "Buah", "Soft drink & air mineral"],
];

const menus = [
  { id: "A", cols: menuA },
  ...menuPackages.slice(1).map((m) => {
    const all = m.sections.flatMap((s) => s.items);
    const half = Math.ceil(all.length / 2);
    return { id: m.id, cols: [all.slice(0, half), all.slice(half)] };
  }),
];

const gubukan = ["Soto Betawi", "Sate ayam", "Bakso Malang", "Siomay", "Pempek", "Zuppa soup", "Mie bakso", "Es krim"];

const faq = [
  {
    q: "500 porsi itu untuk berapa undangan?",
    a: "Patokan kami: 1 undangan = 2 orang, jadi 500 porsi cukup untuk ± 250 undangan",
  },
  {
    q: "Bisa untuk acara di rumah?",
    a: "Bisa. Kami juga menyediakan sewa tenda untuk acara di rumah.",
  },
  {
    q: "Apa saja yang bisa disesuaikan?",
    a: "Harga mulai dari, bisa disesuaikan dengan budget Anda. Kirim detail dan budget lewat WhatsApp, kami susun bersama.",
  },
  {
    q: "Bagaimana kalau tanggal acara mundur?",
    a: "Kabari kami lewat WhatsApp secepatnya, kami cek ketersediaan tanggal barunya. Perubahan dan tambahan order dikonfirmasi paling lambat H-14.",
  },
];

const hidangan = ["/images/home/hid-1.jpg", "/images/home/hid-2.jpg", "/images/home/hid-3.jpg"];
const hidanganAlt = ["Prasmanan", "Sate ayam", "Hidangan Indonesia"];

export function PaketHarga() {
  return (
    <div className="hm">
      <section className="hm-hero hm-hero-sub">
        <Image src="/images/home/hero.jpg" alt="" fill priority sizes="100vw" className="hm-cover" />
        <div className="hm-hero-shade hm-hero-shade-sub" />
        <SiteHeader />
        <div className="hm-hero-body hm-sub-body">
          <p className="hm-crumb">Beranda / Paket &amp; harga</p>
          <h1 className="hm-h1 hm-h1-xl">Paket &amp; harga</h1>
          <div className="hm-spacer" aria-hidden="true" />
          <p className="hm-sub-hero">
            Dua paket lengkap untuk resepsi dan akad. Harga mulai dari, bisa disesuaikan dengan budget Anda
          </p>
        </div>
      </section>

      <section className="hm-sec hm-dark" id="paket">
        <div className="hm-paket hm-paket-tall">
          {pakets.map((p) => (
            <article key={p.name} className="hm-paket-card">
              <Image src={p.img} alt="" fill sizes="(max-width: 900px) 100vw, 640px" className="hm-cover" />
              <div className="hm-paket-shade hm-paket-shade-tall" />
              <div className="hm-paket-body hm-paket-isi">
                <div className="hm-paket-top">
                  <h2 className="hm-h-md">{p.name}</h2>
                  <p className="hm-paket-porsi">{p.porsi}</p>
                  <div className="hm-harga">
                    <p className="hm-paket-porsi">Mulai dari</p>
                    <p className="hm-price">{p.price}</p>
                    <p className="hm-paket-porsi">Bisa disesuaikan dengan budget Anda</p>
                  </div>
                  <ul className="hm-daftar">
                    {p.rows.map((r) => <li key={r}>{r}</li>)}
                  </ul>
                </div>
                <div className="hm-paket-cta">
                  <p className="hm-bonus">{p.bonus}</p>
                  <a
                    className="hm-btn hm-btn-light hm-btn-block"
                    href={waPaket(p.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Tanya paket ini via WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <Btn href="/kirim-detail" variant="line" external={false}>Sudah punya rencana? Kirim detail &amp; budget</Btn>
      </section>

      <section className="hm-sec hm-beige hm-menu-sec">
        <div className="hm-head">
          <p className="hm-eyebrow">Catering</p>
          <h2 className="hm-h-lg">Pilihan menu prasmanan</h2>
          <p className="hm-sub">Semua menu halal. Pilih satu dari empat menu, gubukan menyesuaikan paket</p>
        </div>
        <div className="hm-hid-img">
          {hidangan.map((src, i) => (
            <div key={src} className={`hm-hid-i hm-hid-${i}`}>
              <Image src={src} alt={hidanganAlt[i]} fill sizes="(max-width: 900px) 100vw, 527px" className="hm-cover" />
            </div>
          ))}
        </div>
        <MenuTabs menus={menus} />
        <div className="hm-gubukan">
          <h3 className="hm-h-sm">Gubukan (live station)</h3>
          <ul className="hm-chips">
            {gubukan.map((g) => <li key={g}>{g}</li>)}
          </ul>
        </div>
      </section>

      <section className="hm-sec hm-faq-sec">
        <h2 className="hm-h-lg hm-faq-title">Pertanyaan yang sering ditanyakan</h2>
        <Faq items={faq} />
      </section>

      <CtaSection />
      <SiteFooter />
    </div>
  );
}
