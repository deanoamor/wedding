import Image from "next/image";
import { GaleriGrid, type Foto } from "./GaleriClient";
import { Btn, CinematicVideo, CtaSection, INSTAGRAM_URL, SiteFooter, SiteHeader } from "./shared";

const i = (n: string) => `/images/home/${n}.jpg`;

// Foto asli dari pernikahan klien. Nama venue belum diisi.
const fotos: Foto[] = [
  { title: "Pelaminan bunga", loc: "", img: i("f-pelaminan"), adat: "Umum", layanan: "Dekorasi" },
  { title: "Pengantin adat Sunda", loc: "", img: i("f-sunda"), adat: "Sunda", layanan: "Rias & Busana" },
  { title: "Gate & lorong masuk", loc: "", img: i("f-gate"), adat: "Umum", layanan: "Dekorasi" },
  { title: "Organ tunggal & penyanyi", loc: "", img: i("f-organ"), adat: "Umum", layanan: "Hiburan" },
  { title: "Dekorasi buffet", loc: "", img: i("f-buffet"), adat: "Umum", layanan: "Catering" },
  { title: "Rias pengantin", loc: "", img: i("f-rias"), adat: "Umum", layanan: "Rias & Busana" },
  { title: "Pengantin adat Jawa", loc: "", img: i("f-jawa"), adat: "Jawa", layanan: "Rias & Busana" },
  { title: "Tarian penyambutan", loc: "", img: i("f-tari"), adat: "Jawa", layanan: "Wedding Organizer" },
  { title: "Akad nikah", loc: "", img: i("f-akad"), adat: "Sunda", layanan: "Dokumentasi" },
  { title: "Kirab pengantin", loc: "", img: i("f-kirab"), adat: "Umum", layanan: "Wedding Organizer" },
  { title: "Potret di pelaminan", loc: "", img: i("f-maroon"), adat: "Umum", layanan: "Dokumentasi" },
  { title: "Detail rias & melati", loc: "", img: i("f-detail"), adat: "Umum", layanan: "Dokumentasi" },
];

export function Galeri() {
  return (
    <div className="hm">
      <section className="hm-hero hm-hero-sub hm-hero-layanan">
        <Image src="/images/home/f-hero.jpg" alt="" fill priority sizes="100vw" className="hm-cover" />
        <div className="hm-hero-shade hm-hero-shade-sub" />
        <SiteHeader />
        <div className="hm-hero-body hm-sub-body">
          <p className="hm-crumb">Beranda / Galeri</p>
          <h1 className="hm-h1 hm-h1-lg">Galeri</h1>
          <p className="hm-sub-hero">Foto asli dari pernikahan yang kami tangani. Suka satu dekorasi? Tanyakan langsung</p>
        </div>
      </section>

      <section className="hm-sec hm-sec-list hm-galeri-sec">
        <CinematicVideo />
        <GaleriGrid fotos={fotos} />
        <Btn href={INSTAGRAM_URL} variant="outline">Muat lebih banyak</Btn>
      </section>

      <CtaSection />
      <SiteFooter />
    </div>
  );
}
