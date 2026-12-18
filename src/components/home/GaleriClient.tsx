"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

export type Foto = {
  title: string;
  loc: string;
  img: string;
  adat: string;
  layanan: string;
};

const ALL = "Semua";

function Field({
  label,
  value,
  onChange,
  options,
  allLabel,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
  allLabel: string;
}) {
  const id = `f-${label}`;
  return (
    <div className="hm-field">
      <label htmlFor={id}>{label}</label>
      <div className={`hm-select${value !== ALL ? " is-set" : ""}`}>
        <select id={id} value={value} onChange={(e) => onChange(e.target.value)}>
          <option value={ALL}>{allLabel}</option>
          {options.map((o) => (
            <option key={o} value={o}>{o}</option>
          ))}
        </select>
        <svg width="12" height="6" viewBox="0 0 12 6" fill="none" aria-hidden="true">
          <path d="M1 1l5 4 5-4" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );
}

export function GaleriGrid({ fotos }: { fotos: Foto[] }) {
  const [adat, setAdat] = useState(ALL);
  const [venue, setVenue] = useState(ALL);
  const [layanan, setLayanan] = useState(ALL);

  const uniq = (k: (f: Foto) => string) => [...new Set(fotos.map(k))];
  const shown = useMemo(
    () =>
      fotos.filter(
        (f) =>
          (adat === ALL || f.adat === adat) &&
          (venue === ALL || f.loc === venue) &&
          (layanan === ALL || f.layanan === layanan),
      ),
    [fotos, adat, venue, layanan],
  );
  const dirty = adat !== ALL || venue !== ALL || layanan !== ALL;
  const reset = () => {
    setAdat(ALL);
    setVenue(ALL);
    setLayanan(ALL);
  };

  return (
    <>
      <div className="hm-bar">
        <div className="hm-fields">
          <Field label="Adat" value={adat} onChange={setAdat} options={uniq((f) => f.adat)} allLabel="Semua adat" />
          {fotos.some((f) => f.loc) && <Field label="Venue" value={venue} onChange={setVenue} options={uniq((f) => f.loc)} allLabel="Semua venue" />}
          <Field label="Layanan" value={layanan} onChange={setLayanan} options={uniq((f) => f.layanan)} allLabel="Semua layanan" />
        </div>
        <div className="hm-hasil">
          <span aria-live="polite">Menampilkan {shown.length} foto</span>
          <button type="button" onClick={reset} disabled={!dirty}>Reset filter</button>
        </div>
      </div>

      {shown.length === 0 ? (
        <p className="hm-empty">Belum ada foto untuk filter ini. Coba reset filter.</p>
      ) : (
        <div className="hm-photos">
          {shown.map((f, i) => (
            <figure key={`${f.title}-${i}`} className="hm-tile">
              <div className="hm-tile-img">
                <Image src={f.img} alt={f.title} fill sizes="(max-width: 900px) 50vw, 308px" className="hm-cover" />
              </div>
              <figcaption>
                <h2>{f.title}</h2>
                {f.loc && <p>{f.loc}</p>}
              </figcaption>
            </figure>
          ))}
        </div>
      )}
    </>
  );
}
