// Static export di GitHub Pages: tanpa optimizer, cukup tambahkan basePath.
export default function imageLoader({ src }: { src: string }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return src.startsWith("/") ? `${base}${src}` : src;
}
