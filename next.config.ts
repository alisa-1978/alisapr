import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920, 2400],
  },
  async redirects() {
    return [
      { source: "/testimonials", destination: "/client-experience#testimonials", permanent: true },
      { source: "/talk-to-me", destination: "/contact", permanent: true },
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/news", destination: "/press", permanent: true },
      { source: "/services/seo", destination: "/services/seo-aeo-geo-website-development", permanent: true },
      { source: "/services/aeo", destination: "/services/seo-aeo-geo-website-development", permanent: true },
      { source: "/services/geo", destination: "/services/seo-aeo-geo-website-development", permanent: true },
      { source: "/services/google-ranking-seo", destination: "/services/seo-aeo-geo-website-development", permanent: true },
      { source: "/services/website-development", destination: "/services/seo-aeo-geo-website-development", permanent: true },
      { source: "/services/digital-marketing", destination: "/services", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;
