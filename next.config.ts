import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactCompiler: true,

  // Static export for Firebase Hosting
  output: 'export',

  // Disable image optimization for static export
  // (swap back to default if using Vercel/server deployment)
  images: {
    unoptimized: true,
  },

  // Trailing slash for Firebase routing compatibility
  trailingSlash: false,
}

export default nextConfig
