// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['framer-motion', 'lucide-react'],
  },
  eslint: {
    ignoreDuringBuilds: false, // run lint during build
  },
  typescript: {
    ignoreBuildErrors: false, // fail build on TS errors
  },
  trailingSlash: false,
  poweredByHeader: false,
};

export default nextConfig;
