import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
const https = process.env.NEXT_PUBLIC_SITE_URL?.startsWith("https://");
const turnstile = "https://challenges.cloudflare.com";

// Pages are prerendered, so scripts are allowed inline instead of by nonce.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} ${turnstile}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self'",
  "font-src 'self'",
  `connect-src 'self' ${turnstile}`,
  `frame-src https://www.google.com https://maps.google.com ${turnstile}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(https ? ["upgrade-insecure-requests"] : []),
].join("; ");

const security = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  // Stops Next from picking up lockfiles outside this folder.
  turbopack: { root: process.cwd() },
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [45, 60, 75, 90],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async redirects() {
    // Guest stories now live on the gallery page.
    return [{ source: "/guest-stories", destination: "/gallery#guest-stories", permanent: true }];
  },
  async headers() {
    return [
      { source: "/(.*)", headers: security },
      {
        source: "/:dir(videos|icons)/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
    ];
  },
};

export default nextConfig;
