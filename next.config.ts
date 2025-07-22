// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/api/v1/:path*", // All requests to /api/v1/*...
        destination: "http://localhost:3000/api/v1/:path*", // ...will be proxied here
      },
    ];
  },
};

export default nextConfig;
