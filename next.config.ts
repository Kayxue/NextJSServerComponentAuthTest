import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://100.94.78.5:3000/api/:path*',
      },
    ];
  },
};

export default nextConfig;
