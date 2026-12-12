import Image from "next/image";
import Link from "next/link";
import { Btn, CtaSection, SiteFooter, SiteHeader } from "./shared";

const layanan = [
  { n: "Wedding Organizer", d: "Koordinasi dari persiapan sampai hari-H", p: "Mulai Rp 6.500.000", img: "tile-wo", slug: "wedding-organizer" },
  { n: "Catering & Gubukan", d: "Prasmanan halal + live station", p: "Mulai Rp 55.000 / porsi", img: "tile-catering", slug: "catering-gubukan" },
  { n: "Dekorasi Pelaminan", d: "Pelaminan adat & modern", p: "Mulai Rp 12.000.000", img: "tile-dekor", slug: "dekorasi-pelaminan" },
  { n: "Rias & Busana Pengantin", d: "Rias dan busana adat", p: "Mulai Rp 8.000.000", img: "tile-rias", slug: "rias-busana-pengantin" },
  { n: "Dokumentasi Foto & Video", d: "Album, video, file master", p: "Mulai Rp 7.500.000", img: "tile-dok", slug: "dokumentasi-foto-video" },
  { n: "MC & Hiburan", d: "MC, organ tunggal, penyanyi", p: "Mulai Rp 5.000.000", img: "tile-mc", slug: "mc-hiburan" },
  { n: "Sewa Tenda", d: "Tenda untuk acara di rumah", p: "Harga sesuai ukuran", img: "tile-tenda", slug: "sewa-tenda" },
  { n: "Undangan Digital", d: "8 desain, link per tamu", p: "Mulai Rp 250.000", img: "tile-undangan", slug: "undangan-digital" },
];

export function Layanan() {
  return (
    <div className="hm">
      <section className="hm-hero hm-hero-sub hm-hero-layanan">
        <Image src="/images/home/hero.jpg" alt="" fill priority sizes="100vw" className="hm-cover" />
        <div className="hm-hero-shade hm-hero-shade-sub" />
        <SiteHeader />
        <div className="hm-hero-body hm-sub-body">
          <p className="hm-crumb">Beranda / Layanan</p>
          <h1 className="hm-h1 hm-h1-lg">Layanan pernikahan lengkap</h1>
          <p className="hm-sub-hero">Bisa dipesan satuan, atau lebih hemat dalam paket</p>
        </div>
      </section>

      <section className="hm-sec hm-sec-list">
        <div className="hm-tiles hm-tiles-price">
          {layanan.map((l) => (
            <figure key={l.n} className="hm-tile">
              <div className="hm-tile-img">
                <Image
                  src={`/images/home/${l.img}.jpg`}
                  alt={l.n}
                  fill
                  sizes="(max-width: 900px) 50vw, 308px"
                  className="hm-cover"
                />
              </div>
              <figcaption>
                <h2>{l.n}</h2>
                <p>{l.d}</p>
                <p className="hm-tile-price">{l.p}</p>
                <Link className="hm-tile-link" href={`/layanan/${l.slug}`}>
                  Lihat detail
                </Link>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="hm-banner-paket">
        <div className="hm-bp-text">
          <h2 className="hm-h-lg">Mau semuanya sekaligus?</h2>
          <p className="hm-sub">
            Paket Favorite dan Exclusive sudah mencakup layanan utama, lebih hemat daripada satuan
          </p>
        </div>
        <Btn href="/paket-harga" variant="outline" external={false}>Lihat paket &amp; harga</Btn>
      </section>

      <CtaSection />
      <SiteFooter />
    </div>
  );
}
