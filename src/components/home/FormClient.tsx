"use client";

import { useState } from "react";
import { WA_BASE } from "./shared";

const PAKET = ["Favorite", "Exclusive", "Belum tahu"];
const LOKASI = ["Rumah", "Gedung"];
const TAMU = ["< 300", "300–500", "500–800", "> 800 orang"];
const ADAT = ["Sunda", "Betawi", "Jawa", "Padang", "Batak", "Mandailing/Tapanuli", "Aceh", "Nasional/modern", "Lainnya"];
const BUDGET = ["< Rp 55 jt", "Rp 55–60 jt", "Rp 60–75 jt", "Rp 75–80 jt", "> Rp 80 jt", "Belum tahu"];

function Chips({
  label,
  options,
  value,
  onChange,
  optional,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  optional?: boolean;
}) {
  return (
    <fieldset className="hm-ff">
      <legend>{label}</legend>
      <div className="hm-fchips" role="radiogroup" aria-label={label}>
        {options.map((o) => {
          const on = value === o;
          return (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={on}
              className={`hm-fchip${on ? " is-on" : ""}`}
              // Pilihan opsional boleh dikosongkan lagi dengan klik ulang.
              onClick={() => onChange(on && optional ? "" : o)}
            >
              {o}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

export function DetailForm() {
  const [nama, setNama] = useState("");
  const [area, setArea] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [belumPasti, setBelumPasti] = useState(false);
  const [paket, setPaket] = useState("");
  const [lokasi, setLokasi] = useState("");
  const [tamu, setTamu] = useState("");
  const [adat, setAdat] = useState("");
  const [budget, setBudget] = useState("");
  const [err, setErr] = useState("");

  const fmtTanggal = (v: string) =>
    new Date(`${v}T00:00:00`).toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama.trim()) return setErr("Isi nama Anda dulu.");
    const opt = (label: string, v: string) => (v.trim() ? `${label}: ${v.trim()}` : null);
    const baris = [
      "Halo Boenda Ida, saya mau kirim detail & budget 💍",
      "",
      `Nama: ${nama.trim()}`,
      opt("Area", area),
      `Tanggal acara: ${belumPasti || !tanggal ? "Belum pasti" : fmtTanggal(tanggal)}`,
      opt("Paket", paket),
      opt("Lokasi", lokasi),
      opt("Jumlah tamu", tamu),
      opt("Adat", adat),
      opt("Budget", budget),
    ].filter((x): x is string => x !== null);
    setErr("");
    window.open(`${WA_BASE}?text=${encodeURIComponent(baris.join("\n"))}`, "_blank", "noopener,noreferrer");
  };

  return (
    <form className="hm-form" onSubmit={submit} noValidate>
      <div className="hm-frow">
        <div className="hm-ff">
          <label htmlFor="f-nama">Nama</label>
          <input id="f-nama" className="hm-input" value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama Anda" autoComplete="name" aria-invalid={!!err} aria-describedby={err ? "f-err" : undefined} />
        </div>
        <div className="hm-ff">
          <label htmlFor="f-area">Area</label>
          <input id="f-area" className="hm-input" value={area} onChange={(e) => setArea(e.target.value)} placeholder="Contoh: Cibubur" autoComplete="address-level2" />
        </div>
      </div>

      <div className="hm-ff">
        <label htmlFor="f-tgl">Tanggal acara</label>
        <div className="hm-ftgl">
          <input id="f-tgl" type="date" className="hm-input" value={tanggal} disabled={belumPasti} onChange={(e) => setTanggal(e.target.value)} />
          <button
            type="button"
            role="checkbox"
            aria-checked={belumPasti}
            className={`hm-fchip${belumPasti ? " is-on" : ""}`}
            onClick={() => setBelumPasti((v) => !v)}
          >
            Belum pasti
          </button>
        </div>
      </div>

      <div className="hm-frow hm-frow-pl">
        <Chips label="Paket" options={PAKET} value={paket} onChange={setPaket} />
        <Chips label="Lokasi" options={LOKASI} value={lokasi} onChange={setLokasi} />
      </div>
      <Chips label="Jumlah tamu" options={TAMU} value={tamu} onChange={setTamu} />
      <Chips label="Adat" options={ADAT} value={adat} onChange={setAdat} />
      <Chips label="Budget (opsional)" options={BUDGET} value={budget} onChange={setBudget} optional />

      <div className="hm-faksi">
        {err && <p id="f-err" role="alert" className="hm-ferr">{err}</p>}
        <button type="submit" className="hm-fsubmit">Kirim lewat WhatsApp</button>
        <p className="hm-fnote">Tidak ada data yang disimpan di website. Pesan langsung terbuka di WhatsApp Anda.</p>
      </div>
    </form>
  );
}
