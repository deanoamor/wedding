import type { Metadata } from "next";
import "../home.css";
import { KirimDetail } from "@/components/home/KirimDetail";

export const metadata: Metadata = {
  title: "Kirim detail & budget",
  description:
    "Kirim detail acara dan budget Anda ke Boenda Ida Wedding lewat WhatsApp. Isi yang Anda tahu saja.",
  alternates: { canonical: "https://boendaida-wedding.com/kirim-detail" },
};

export default function Page() {
  return (
    <div className="lp" style={{ background: "#fff", gap: 0 }}>
      <main>
        <KirimDetail />
      </main>
    </div>
  );
}
