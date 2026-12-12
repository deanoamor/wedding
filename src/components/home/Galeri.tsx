import Image from "next/image";
import { GaleriGrid, type Foto } from "./GaleriClient";
import { Btn, CtaSection, INSTAGRAM_URL, SiteFooter, SiteHeader } from "./shared";

const i = (n: string) => `/images/home/${n}.jpg`;

// Judul, lokasi, dan foto dari Figma. Tag adat & layanan diturunkan dari judulnya.
const fotos: Foto[] = [
  { title: "Pelaminan Sunda", loc: "Gedung Wanita", img: i("tile-dekor"), adat: "Sunda", layanan: "Dekorasi" },
  { title: "Akad adat Minang", loc: "Rumah, Tapos", img: i("tile-rias"), adat: "Minang", layanan: "Rias & Busana" },
  { title: "Tenda dekorasi", loc: "Rumah, Cimanggis", img: i("tile-tenda"), adat: "Umum", layanan: "Dekorasi" },
  { title: "Hiburan tari", loc: "Bagas Raya", img: i("tile-mc"), adat: "Umum", layanan: "Hiburan" },
  { title: "Gubukan & prasmanan", loc: "Gedung Wanita", img: i("tile-catering"), adat: "Umum", layanan: "Catering" },
  { title: "Potret pengantin", loc: "Griya 18", img: i("tile-dok"), adat: "Umum", layanan: "Dokumentasi" },
  { title: "Prosesi adat", loc: "Bagas Raya", img: i("tile-wo"), adat: "Umum", layanan: "Wedding Organizer" },
  { title: "Undangan digital", loc: "Royal Maroon", img: i("tile-undangan"), adat: "Umum", layanan: "Undangan Digital" },
  { title: "Lorong bunga", loc: "Gedung Wanita", img: i("tile-dekor"), adat: "Umum", layanan: "Dekorasi" },
  { title: "Rias pengantin Jawa", loc: "Bagas Raya", img: i("tile-rias"), adat: "Jawa", layanan: "Rias & Busana" },
  { title: "Siraman adat Sunda", loc: "Rumah, Depok", img: i("tile-dok"), adat: "Sunda", layanan: "Wedding Organizer" },
  { title: "Tenda dekorasi", loc: "Rumah, Tapos", img: i("tile-tenda"), adat: "Umum", layanan: "Dekorasi" },
];

export function Galeri() {
  return (
    <div className="hm">
      <section className="hm-hero hm-hero-sub hm-hero-layanan">
        <Image src="/images/home/hero.jpg" alt="" fill priority sizes="100vw" className="hm-cover" />
        <div className="hm-hero-shade hm-hero-shade-sub" />
        <SiteHeader />
        <div className="hm-hero-body hm-sub-body">
          <p className="hm-crumb">Beranda / Galeri</p>
          <h1 className="hm-h1 hm-h1-lg">Galeri</h1>
          <p className="hm-sub-hero">Foto asli dari pernikahan yang kami tangani. Suka satu dekorasi? Tanyakan langsung</p>
        </div>
      </section>

      <section className="hm-sec hm-sec-list hm-galeri-sec">
        <GaleriGrid fotos={fotos} />
        <Btn href={INSTAGRAM_URL} variant="outline">Muat lebih banyak</Btn>
      </section>

      <CtaSection />
      <SiteFooter />
    </div>
  );
}
