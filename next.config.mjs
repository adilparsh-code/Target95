/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // The chat preview runs the dev server behind a per-session hostname. Read it
  // from the environment so no preview host is committed, and production keeps
  // the default origin checks.
  allowedDevOrigins: [process.env.PREVIEW_DEV_ORIGIN].filter(Boolean),
  // Keep page-data collection within the memory budget on constrained CI/hosting
  // runners while still allowing Next.js to parallelise route work.
  experimental: {
    cpus: 1,
  },
  // Keep the stable Next.js configuration. Experimental cacheComponents was
  // previously disabled because it interfered with stable development/build behavior.
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/java/:path*",
        destination: "/Java/:path*",
        permanent: true,
        statusCode: 308,
        // Next.js redirect sources are case-sensitive; only legacy lowercase
        // aliases should redirect, while canonical /Java requests stay intact.
      },
      {
        source: "/java",
        destination: "/Java",
        permanent: true,
        statusCode: 308,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        source: '/sw.js',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
          {
            key: 'Service-Worker-Allowed',
            value: '/',
          },
        ],
      },
      {
        source: '/manifest.json',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=0, must-revalidate',
          },
        ],
      },
      {
        source: '/icon-:size(48|72|96|128|144|152|192|256|384|512)x:size.png',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/apple-touch-icon.png',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
