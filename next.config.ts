import type { NextConfig } from 'next'

// No pricing page on the Kira site (Jeffrey, 7 Dec 2026): /pricing goes to the quote block.
const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: '/pricing', destination: '/#pricing', permanent: false }]
  },
}

export default nextConfig
