import type { Metadata } from "next";
import "../home.css";
import { Layanan } from "@/components/home/Layanan";

export const metadata: Metadata = {
  title: "Layanan",
  description:
    "Layanan pernikahan Boenda Ida Wedding: wedding organizer, catering & gubukan, dekorasi pelaminan, rias & busana, dokumentasi, MC & hiburan, sewa tenda, dan undangan digital.",
  alternates: { canonical: "https://boendaida-wedding.com/layanan" },
};

export default function Page() {
  return (
    <div className="lp" style={{ background: "#fff", gap: 0 }}>
      <main>
        <Layanan />
      </main>
    </div>
  );
}
