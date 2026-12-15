import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  experimental: { useTypeScriptCli: false },
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
