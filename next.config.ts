import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */

  // React and performance settings
  reactStrictMode: true,
  swcMinify: true,
  poweredByHeader: false,

  async rewrites() {
    return [
      {
        source: process.env.NEXT_PUBLIC_SOURCE_URL as string, // Matches all requests under `/api/admin/`
        destination: process.env.NEXT_PUBLIC_DESTINATION_URL as string, // Proxies to your backend
      },
    ];
  },

  // Security headers for all routes
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "script-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://*.amazonaws.com; frame-ancestors 'none';",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
