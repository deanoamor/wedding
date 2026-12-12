import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "paket-harga", "layanan", "galeri", "kirim-detail"];
  return paths.map((p) => ({ url: `${SITE_URL}/${p ? p + "/" : ""}`, changeFrequency: "monthly" as const, priority: p ? 0.8 : 1 }));
}
