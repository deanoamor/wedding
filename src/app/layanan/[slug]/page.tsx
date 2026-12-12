import type { Metadata } from "next";
import { notFound } from "next/navigation";
import "../../home.css";
import { LayananDetail } from "@/components/home/LayananDetail";
import { bySlug, layananList } from "@/components/home/layananData";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return layananList.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const l = bySlug(slug);
  if (!l) return {};
  return {
    title: l.title,
    description: l.desc,
    alternates: { canonical: `https://boendaida-wedding.com/layanan/${l.slug}` },
  };
}

// Static export: hanya slug dari generateStaticParams yang ada.
export const dynamicParams = false;

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const l = bySlug(slug);
  if (!l) notFound();
  return (
    <div className="lp" style={{ background: "#fff", gap: 0 }}>
      <main>
        <LayananDetail l={l} />
      </main>
    </div>
  );
}
