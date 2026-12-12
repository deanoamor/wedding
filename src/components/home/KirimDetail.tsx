import Image from "next/image";
import { DetailForm } from "./FormClient";
import { CtaSection, SiteFooter, SiteHeader } from "./shared";

export function KirimDetail() {
  return (
    <div className="hm">
      <section className="hm-hero hm-hero-sub hm-hero-form">
        <Image src="/images/home/hero.jpg" alt="" fill priority sizes="100vw" className="hm-cover" />
        <div className="hm-hero-shade hm-hero-shade-sub" />
        <SiteHeader />
        <div className="hm-hero-body hm-sub-body">
          <p className="hm-crumb">Beranda / Kirim detail &amp; budget</p>
          <h1 className="hm-h1 hm-h1-md">Kirim detail &amp; budget</h1>
          <p className="hm-sub-hero">Isi yang Anda tahu saja. Semua bisa diubah lagi di WhatsApp.</p>
        </div>
      </section>

      <section className="hm-formsec">
        <div className="hm-formcard">
          <DetailForm />
        </div>
      </section>

      <CtaSection />
      <SiteFooter />
    </div>
  );
}
