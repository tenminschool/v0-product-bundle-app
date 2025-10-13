/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  env: {
    API_URL_LOCAL: process.env.NEXT_PUBLIC_API_URL_LOCAL,
    API_URL_PROD: process.env.NEXT_PUBLIC_API_URL_PROD,
  },
};

export default nextConfig;
