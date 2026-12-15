import type { NextConfig } from 'next'

const config: NextConfig = {
  devIndicators: false,
  async headers() {
    return [{
      source: '/services/:path*',
      headers: [{ key: 'X-Robots-Tag', value: 'noindex' }],
    }]
  },
  async redirects() {
    return [{ source: '/servicios', destination: '/services/ai-built-apps', permanent: true }]
  },
}

export default config
