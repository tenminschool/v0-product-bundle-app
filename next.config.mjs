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
    ENVIRONMENT: process.env.NEXT_PUBLIC_ENVIRONMENT,
    API_URL:
      process.env[`NEXT_PUBLIC_API_URL_${process.env.NEXT_PUBLIC_ENVIRONMENT}`],
  },
};

export default nextConfig;
