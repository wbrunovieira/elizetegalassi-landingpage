import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site 100% estático, publicado no Cloudflare Workers Static Assets (pasta out/)
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
