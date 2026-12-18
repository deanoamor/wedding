import Image from "next/image";
import { Faq, MenuTabs } from "./PaketClient";
import { Btn, CtaSection, SiteFooter, SiteHeader, waPaket } from "./shared";

// Isi paket, menu, dan gubukan dari brosur.
const pakets = [
  {
    name: "Paket Favorite",
    porsi: "500 porsi (± 250 undangan)",
    price: "Rp 55–60 juta",
    img: "/images/home/f-paket-fav-2.jpg",
    rows: [
      "Buffet utama 400 porsi (Menu A)",
      "Gubukan: bakso 150 porsi, siomay 150 porsi, es krim 2 galon",
      "Dekor catering: buffet & dessert utama, VIP + pembatas, 2 huruf inisial nama",
      "Pelaminan 1 set sesuai adat + bunga, karpet & gazebo jalan, standing flower 3 pasang, mini garden (jika perlu)",
      "Rias akad, rias & busana resepsi: pendamping (orang tua) 2 pasang, pagar ayu 4 orang, among tamu 4 pasang",
      "Perlengkapan: kotak angpau 2, janur, umbul-umbul, spidol, buku tamu",
      "Dokumentasi: album kolase 10 sheet, video shooting, master foto (Google Drive)",
      "MC akad + resepsi",
    ],
    bonus: "Bonus: buffet keluarga 100 porsi + menu akad soto ayam & nasi 100 porsi + dekorasi meja penerima tamu",
  },
  {
    name: "Paket Exclusive",
    porsi: "800 porsi (± 400 undangan)",
    price: "Rp 75–80 juta",
    img: "/images/home/f-paket-exc-2.jpg",
    rows: [
      "Buffet utama 700 porsi (Menu B / C)",
      "Gubukan: bakso malang, siomay, pempek @200 porsi, sate ayam + lontong & zuppa soup @100 porsi, es krim 3 galon",
      "Dekor catering: buffet & dessert utama, VIP + pembatas, 2 huruf inisial nama",
      "Pelaminan 1 set sesuai adat + bunga, karpet & gazebo jalan, standing flower 3 pasang, mini garden (jika perlu)",
      "Rias akad, rias & busana resepsi: pendamping (orang tua) 2 pasang, pagar ayu 4 orang, among tamu 6 pasang",
      "Perlengkapan: kotak angpau 2, janur, umbul-umbul, spidol, buku tamu",
      "Dokumentasi: album kolase 10 sheet, video shooting, master foto (Google Drive)",
      "MC akad + resepsi",
      "Organ tunggal + sound + penyanyi",
    ],
    bonus: "Bonus: buffet keluarga 100 porsi + menu akad Lontong Cap Gomeh 100 porsi + dekorasi meja penerima tamu",
  },
];

const menu = (id: string, harga: string, a: string[], b: string[]) => ({ id, harga, cols: [a, b] });

const menus = [
  menu("A", "Rp 55.000 / porsi",
    ["Nasi putih", "Nasi goreng", "Sup ayam kimlo", "Capcay", "Ayam rica-rica", "Beef teriyaki", "Asinan Jakarta"],
    ["Kerupuk", "Aneka puding", "Aneka snack", "Aneka buah", "Aneka soft drink", "Air mineral"]),
  menu("B", "Rp 60.000 / porsi",
    ["Nasi putih", "Nasi goreng spesial", "Sup kimlo", "Beef teriyaki", "Ayam tepung asam manis", "Sambal goreng krecek", "Cah baby buncis"],
    ["Gado-gado pengantin", "Kerupuk", "Aneka puding", "Aneka snack", "Aneka buah", "Aneka soft drink", "Air mineral"]),
  menu("C", "Rp 70.000 / porsi",
    ["Nasi putih", "Nasi oriental", "Sup ayam", "Sapi lada hitam", "Ayam mentega", "Kakap / gurame / ayam manis", "Capcay seafood"],
    ["Asinan Bogor", "Aneka puding", "Kerupuk", "Aneka snack", "Aneka buah", "Aneka soft drink", "Air mineral"]),
  menu("D", "Rp 85.000 / porsi",
    ["Nasi putih", "Nasi goreng spesial", "Sup iga", "Beef teriyaki", "Ayam suwir cabe hijau", "Udang goreng tempura", "Cah brokoli", "Mix salad"],
    ["Kerupuk", "Aneka puding", "Aneka snack", "Aneka buah", "Aneka soft drink", "Aneka jus", "Air mineral"]),
];

const masakan: [string, string[]][] = [
  ["Daging", ["Daging bola-bola", "Beef steak sayuran", "Daging rica-rica", "Dendeng kering balado", "Rolade daging", "Rendang", "Sambal goreng beef"]],
  ["Ayam", ["Ayam suwir cabai hijau", "Ayam gulai kering", "Ayam rendang", "Ayam masak cabai hijau", "Ayam kuluyuk", "Ayam cah jamur", "Ayam asam padeh", "Ayam panggang bumbu Padang", "Ayam bumbu Bali", "Ayam bumbu rujak", "Ayam saus tiram"]],
  ["Ikan", ["Kakap asam manis", "Kakap pesmol", "Kakap goreng panir", "Gurame asam manis", "Gurame acar kuning"]],
  ["Udang", ["Udang balado kentang", "Udang goreng mentega", "Udang goreng tepung", "Udang asam manis", "Udang saus Padang", "Udang saus tiram", "Udang tempura"]],
  ["Sup", ["Sup sayur kimlo", "Sup ayam jagung", "Sup iga", "Sup buntut", "Sup ayam bakso"]],
  ["Sayuran", ["Cah jagung muda cabai hijau", "Baby buncis cah daging giling", "Cah kailan daging sapi", "Gado-gado", "Cah brokoli", "Smoked beef baby buncis"]],
  ["Salad", ["Salad Bangkok", "Rujak pengantin", "Fruit salad / mix salad", "Asinan Bogor", "Asinan Jakarta", "Asinan pengantin"]],
];

const gubukan = [
  "Aneka gorengan", "Aneka jajanan pasar", "Aneka bubur", "Aneka pasta", "Aneka salad", "Bakso Malang", "Batagor", "Bebek Peking",
  "Chocolate fountain", "Dimsum", "D'crepes", "Empal gentong", "Es krim", "Dawet / podeng", "Kebab", "Kerak telor", "Kupat tahu",
  "Kambing guling", "Lontong Cap Gomeh", "Laksa Jakarta", "Lontong sayur", "Mie bakso", "Martabak telor", "Martabak manis", "Mie kocok",
  "Nasi gudeg", "Nasi timbel / nasi pecel", "Nasi rawon", "Pempek Palembang", "Rawon lengkap", "Soto Betawi", "Soto Kudus",
  "Soto Lamongan / soto ayam", "Soto mie Bogor", "Steamboat", "Siomay Bandung", "Sate kambing + lontong", "Sate ayam + lontong",
  "Sate Padang + ketupat", "Tahu gejrot", "Tekwan", "Tempura", "Zuppa soup", "Dan lain-lain",
];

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
    a: "Harga di atas kisaran untuk area Depok dan bisa disesuaikan dengan budget Anda. Kirim detail dan budget lewat WhatsApp, kami susun bersama.",
  },
  {
    q: "Bagaimana kalau tanggal acara mundur?",
    a: "Kabari kami lewat WhatsApp secepatnya, kami cek ketersediaan tanggal barunya. Batas perubahan mengikuti MoU.",
  },
];

const hidangan = ["/images/home/f-food-1.jpg", "/images/home/f-food-2.jpg", "/images/home/f-food-3.jpg"];
const hidanganAlt = ["Prasmanan", "Lauk prasmanan di pemanas saji", "Asinan dengan kerupuk merah"];

export function PaketHarga() {
  return (
    <div className="hm">
      <section className="hm-hero hm-hero-sub">
        <Image src="/images/home/f-hero.jpg" alt="" fill priority sizes="100vw" className="hm-cover" />
        <div className="hm-hero-shade hm-hero-shade-sub" />
        <SiteHeader />
        <div className="hm-hero-body hm-sub-body">
          <p className="hm-crumb">Beranda / Paket &amp; harga</p>
          <h1 className="hm-h1 hm-h1-xl">Paket &amp; harga</h1>
          <div className="hm-spacer" aria-hidden="true" />
          <p className="hm-sub-hero">
            Dua paket lengkap untuk resepsi dan akad. Kisaran harga area Depok, bisa disesuaikan dengan budget Anda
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
                    <p className="hm-paket-porsi">Kisaran harga, area Depok</p>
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
        <div className="hm-masakan">
          <h3 className="hm-h-sm">Pilihan masakan</h3>
          <div className="hm-masakan-grid">
            {masakan.map(([judul, items]) => (
              <div key={judul}>
                <h4>{judul}</h4>
                <ul>
                  {items.map((m) => <li key={m}>{m}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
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
