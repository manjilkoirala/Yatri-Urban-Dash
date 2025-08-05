// // next.config.js
// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   // React and performance settings
//   reactStrictMode: true,
//   poweredByHeader: false,

//   async rewrites() {
//     return [
//       {
//         source: process.env.NEXT_PUBLIC_SOURCE_URL,
//         destination: process.env.NEXT_PUBLIC_DESTINATION_URL, // ...will be proxied here
//       },
//     ];
//   },

//   // Security headers for all routes
//   async headers() {
//     return [
//       {
//         source: "/:path*",
//         headers: [
//           {
//             key: "Content-Security-Policy",
//             value:
//               "script-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://*.amazonaws.com; frame-ancestors 'none';",
//           },
//           {
//             key: "X-Frame-Options",
//             value: "DENY",
//           },
//           {
//             key: "X-Content-Type-Options",
//             value: "nosniff",
//           },
//           {
//             key: "Strict-Transport-Security",
//             value: "max-age=31536000; includeSubDomains; preload",
//           },
//           {
//             key: "X-XSS-Protection",
//             value: "1; mode=block",
//           },
//           {
//             key: "Referrer-Policy",
//             value: "strict-origin-when-cross-origin",
//           },
//         ],
//       },
//     ];
//   },
// };

// export default nextConfig;

// @ts-check

/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  /* config options here */
  output: "standalone",
};

export default nextConfig;
