import type { Metadata } from "next";
import "../home.css";
import { Galeri } from "@/components/home/Galeri";

export const metadata: Metadata = {
  title: "Galeri",
  description:
    "Galeri foto pernikahan yang ditangani Boenda Ida Wedding: pelaminan, rias & busana adat, tenda dekorasi, gubukan, dan hiburan.",
  alternates: { canonical: "https://boendaida-wedding.com/galeri" },
};

export default function Page() {
  return (
    <div className="lp" style={{ background: "#fff", gap: 0 }}>
      <main>
        <Galeri />
      </main>
    </div>
  );
}
