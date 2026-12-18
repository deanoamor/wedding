import Image from "next/image";
import Link from "next/link";
import { MobileMenu } from "./MobileMenu";
import { SmoothScroll } from "./SmoothScroll";
import { INSTAGRAM_URL, WA_BASE, WA_URL } from "./constants";

export { INSTAGRAM_URL, WA_BASE, WA_URL };

export const waCheck = `${WA_BASE}?text=${encodeURIComponent("Halo Boenda Ida, saya mau cek ketersediaan tanggal 💍")}`;
export const waPlan = `${WA_BASE}?text=${encodeURIComponent("Halo Boenda Ida, saya sudah punya rencana dan mau kirim detail & budget 💍")}`;
export const waPaket = (n: string) =>
  `${WA_BASE}?text=${encodeURIComponent(`Halo Boenda Ida, saya tertarik dengan ${n} 💍`)}`;

export const navLinks = [
  { label: "Paket & harga", href: "/paket-harga" },
  { label: "Layanan", href: "/layanan" },
  { label: "Galeri", href: "/galeri" },
  { label: "Tentang", href: "/#tentang" },
];

type Variant = "light" | "ghost" | "dark" | "outline" | "line";

export function Btn({
  href,
  children,
  variant = "light",
  external = true,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  external?: boolean;
}) {
  const cls = `hm-btn hm-btn-${variant}`;
  if (!external) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="hm-header">
      <SmoothScroll />
      <div className="hm-header-l">
        <Link href="/" className="hm-logo" aria-label="Boenda Ida Wedding">
          <Image src="/images/home/logo.png" alt="" width={46} height={40} />
        </Link>
        <nav className="hm-nav" aria-label="Navigasi utama">
          {navLinks.map((l) => (
            <Link key={l.label} href={l.href}>{l.label}</Link>
          ))}
        </nav>
      </div>
      <div className="hm-header-r">
        <a href="#footer" className="hm-nav-contact">Kontak</a>
        <Btn href={WA_URL} variant="light">Chat WhatsApp</Btn>
      </div>
      <MobileMenu links={navLinks} waUrl={WA_URL} />
    </header>
  );
}

export function CtaSection({
  title = "Sudah punya tanggal?",
  sub = "Kami cek ketersediaannya hari ini, gratis dan tanpa komitmen",
  label = "Cek tanggal via WhatsApp",
  mobileLabel,
  href = waCheck,
}: { title?: string; sub?: string; label?: string; mobileLabel?: string; href?: string } = {}) {
  return (
    <section className="hm-sec hm-cta-sec">
      <div className="hm-banner hm-cta">
        <Image src="/images/home/f-cta.jpg" alt="" fill sizes="(max-width: 900px) 100vw, 1280px" className="hm-cover" />
        <div className="hm-banner-shade" />
        <h2 className="hm-h-lg">{title}</h2>
        <p>{sub}</p>
        <Btn href={href}>
          {mobileLabel ? (
            <>
              <span className="hm-dsk">{label}</span>
              <span className="hm-mob">{mobileLabel}</span>
            </>
          ) : (
            label
          )}
        </Btn>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="hm-footer" id="footer">
      <div className="hm-foot-top">
        <p className="hm-h-lg">Sampai jumpa di<br />hari bahagiamu</p>
        <Btn href={WA_URL}>Chat WhatsApp</Btn>
      </div>
      <hr className="hm-rule-light" />
      <div className="hm-foot-cols">
        <div>
          <h4>Menu</h4>
          {navLinks.map((l) => <Link key={l.label} href={l.href}>{l.label}</Link>)}
        </div>
        <div>
          <h4>Kontak</h4>
          <a href="tel:+6282118287879">0821-1828-7879</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">Instagram <br className="hm-mbr" />@boendaida.wedding</a>
        </div>
        <div>
          <h4>Kantor</h4>
          <p>Jl. Jatijajar II Gg. Sawo RT.03/08, <br className="hm-dbr" />Tapos, Depok</p>
        </div>
        <div>
          <h4>Galeri</h4>
          <p>Permata Cimanggis, <br className="hm-dbr" />Cluster Kumala Blok B1/38</p>
          <p>Senin–Sabtu, 09.00–17.00 WIB</p>
        </div>
      </div>
      <p className="hm-copy">© 2027 Boenda Ida Wedding</p>
      <p className="hm-wordmark" aria-hidden="true">Boenda Ida</p>
    </footer>
  );
}

const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function CinematicVideo() {
  return (
    <video className="hm-video" controls playsInline preload="none" poster={`${BASE}/videos/cinematic-poster.jpg`} aria-label="Video cinematic pernikahan">
      <source src={`${BASE}/videos/cinematic.mp4`} type="video/mp4" />
    </video>
  );
}
