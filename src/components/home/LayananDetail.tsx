import Image from "next/image";
import Link from "next/link";
import { Faq } from "./PaketClient";
import { layananList, type LayananDetail as D } from "./layananData";
import { Btn, CtaSection, SiteFooter, SiteHeader, waPaket } from "./shared";

export function LayananDetail({ l }: { l: D }) {
  const wa = waPaket(l.nama);
  const lain = layananList.filter((x) => x.slug !== l.slug).slice(0, 3);
  return (
    <div className="hm">
      <section className="hm-hero hm-hero-sub hm-hero-layanan hm-hero-detail">
        <Image src="/images/home/f-hero.jpg" alt="" fill priority sizes="100vw" className="hm-cover" />
        <div className="hm-hero-shade hm-hero-shade-sub" />
        <SiteHeader />
        <div className="hm-hero-body hm-sub-body">
          <p className="hm-crumb">Beranda / Layanan / {l.nama}</p>
          <h1 className={`hm-h1 ${l.titleSmall ? "hm-h1-md" : "hm-h1-lg"}`}>{l.title}</h1>
          <p className="hm-sub-hero">{l.sub}</p>
          <Btn href={wa}>Tanya {l.nama} via WhatsApp</Btn>
        </div>
      </section>

      <section className="hm-sec hm-sec-beige">
        <h2 className="hm-h-lg">Yang Anda dapat</h2>
        <ul className="hm-poin">
          {l.poin.map((p) => (
            <li key={p}>
              <svg width="16" height="11" viewBox="0 0 16 11" fill="none" aria-hidden="true">
                <path d="M1 5.5l4.5 4.5L15 1" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              {p}
            </li>
          ))}
        </ul>
      </section>

      <section className="hm-sec">
        <h2 className="hm-h-lg">Foto hasil kerja</h2>
        <div className="hm-fotos4">
          {l.fotos.map((f, i) => (
            <div key={`${f}-${i}`} className="hm-tile-img">
              <Image
                src={`/images/home/${f}.jpg`}
                alt={`${l.nama} ${i + 1}`}
                fill
                sizes="(max-width: 900px) 50vw, 308px"
                className="hm-cover"
              />
            </div>
          ))}
        </div>
        <Btn href="/galeri" variant="outline" external={false}>Lihat semua di galeri</Btn>
      </section>

      <section className="hm-hsec">
        <div className="hm-hcard">
          <p className="hm-hlabel">Harga</p>
          <p className="hm-hval">{l.harga}</p>
          {l.hargaList && (
            <ul className="hm-hlist">
              {l.hargaList.map((h) => <li key={h}>{h}</li>)}
            </ul>
          )}
          <p className="hm-hket">Bisa disesuaikan dengan kebutuhan dan budget Anda.</p>
        </div>
        <div className="hm-hcard">
          <p className="hm-hlabel">Satuan atau paket</p>
          <p className="hm-hket hm-hket-w">{l.satuan ?? "Bisa dipesan satuan, atau lebih hemat dalam Paket Favorite / Exclusive."}</p>
          <Btn href="/paket-harga" variant="line" external={false}>Lihat paket &amp; harga →</Btn>
        </div>
      </section>

      <section className="hm-sec hm-faq-sec">
        <h2 className="hm-h-lg hm-faq-title">Pertanyaan yang sering ditanyakan</h2>
        <Faq items={l.faq} />
      </section>

      <section className="hm-sec hm-sec-beige">
        <h2 className="hm-h-lg">Layanan lain</h2>
        <ul className="hm-lain">
          {lain.map((x) => (
            <li key={x.slug}>
              <Link href={`/layanan/${x.slug}`}>
                <span>{x.nama}</span>
                <span aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaSection
        title="Tanya untuk tanggal Anda"
        sub="0821-1828-7879 · WhatsApp atau telepon"
        label={`Tanya ${l.nama} via WhatsApp`}
        mobileLabel="Tanya via WhatsApp"
        href={wa}
      />
      <SiteFooter />
    </div>
  );
}
