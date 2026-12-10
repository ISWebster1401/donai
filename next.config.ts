import type { NextConfig } from "next";

// NEXT_DIST_DIR permite un dev server local separado de los builds de producción.
const nextConfig: NextConfig = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
