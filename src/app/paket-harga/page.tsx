import type { Metadata } from "next";
import "../home.css";
import { PaketHarga } from "@/components/home/PaketHarga";

export const metadata: Metadata = {
  title: "Paket & Harga",
  description:
    "Paket pernikahan Boenda Ida Wedding: Favorite 500 porsi mulai Rp 38.500.000 dan Exclusive 800 porsi mulai Rp 62.000.000, lengkap dengan pilihan menu prasmanan dan gubukan.",
  alternates: { canonical: "https://boendaida-wedding.com/paket-harga" },
};

export default function Page() {
  return (
    <div className="lp" style={{ background: "#fff", gap: 0 }}>
      <main>
        <PaketHarga />
      </main>
    </div>
  );
}
