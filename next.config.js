/** @type {import('next').NextConfig} */
const nextConfig = {
  // NOTE: output:'export' and distDir:'dist' are intentionally excluded.
  // Vercel serves Next.js natively — no static export needed.
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

module.exports = nextConfig;
