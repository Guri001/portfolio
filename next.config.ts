import type { NextConfig } from "next";

// Set by the GitHub Pages workflow to "/<repo-name>" so the exported site
// works when served from a subdirectory. Empty locally and on custom domains.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  distDir: "dist",
  basePath,
  // Pin the workspace root so a stray lockfile in a parent directory is not
  // picked up instead of this project's.
  turbopack: {
    root: import.meta.dirname,
  },
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ["127.0.0.1", "localhost"],
};

export default nextConfig;
