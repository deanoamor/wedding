import type { NextConfig } from "next";

// Set by the GitHub Pages workflow (e.g. "/wedding"); empty for local dev.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: { agentUpgrade: "security" },
  output: "export",
  trailingSlash: true,
  basePath,
  images: { loader: "custom", loaderFile: "./src/lib/imageLoader.ts" },
};

export default nextConfig;
