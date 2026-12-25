import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Don't advertise the framework version.
  poweredByHeader: false,
  // Serve modern image formats from the optimizer where the browser supports them.
  images: { formats: ["image/avif", "image/webp"] },
  async headers() {
    return [
      {
        // Security headers on every route (invisible to visitors).
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
        ],
      },
      {
        // Project covers and the portrait change rarely: let browsers keep them
        // for a week instead of revalidating on every visit.
        source: "/work/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
        ],
      },
      {
        source: "/portrait.webp",
        headers: [
          { key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" },
        ],
      },
    ];
  },
};

export default nextConfig;
