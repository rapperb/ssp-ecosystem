import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';
const REPO_NAME = 'ssp-ecosystem'; // Ajusta si el nombre del repositorio cambia

const nextConfig: NextConfig = {
  output: "export",
  basePath: isProd ? `/${REPO_NAME}` : '',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
