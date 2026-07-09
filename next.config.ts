import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "export",
  basePath: "/portfolio-julia-dias",
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ["192.168.0.114"],
};

export default nextConfig;
