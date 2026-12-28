import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Canonical URLs have no trailing slash. The automatic slash redirect is
  // off so proxy.ts can fold the slash, the apex host, and legacy paths
  // into one redirect. next.config redirects run before proxy, so they
  // are not used for these or the requests would chain.
  trailingSlash: false,
  skipTrailingSlashRedirect: true,
  async rewrites() {
    // Static, self-contained quiz page in public/ready-to-buy (Facebook lead magnet).
    return [
      { source: "/ready-to-buy", destination: "/ready-to-buy/index.html" },
      // Video-free version of the quiz, pinned in livestream chats.
      { source: "/live-quiz", destination: "/live-quiz/index.html" },
    ];
  },
  outputFileTracingIncludes: {
    "/api/blog/**": ["./public/blog-content/**/*"],
    "/podcast/**": ["./content/podcast/**/*"],
  },
  images: {
unoptimized: true,
    // AVIF when the browser accepts it, WebP otherwise. The hero photo is
    // the usual LCP image, so the smaller format matters on first paint.
    formats: ["image/avif", "image/webp"],
    // Enables real Next/Image optimization (resize + AVIF/WebP) for the
    // legacy site's CDN-hosted logo/headshot instead of serving them raw.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "assets.cdn.filesafe.space",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
      },
    ],
    // Only for our own trusted, same-origin placeholder graphics under
    // /public/listings (sandboxed CSP per Next's documented pattern) — not
    // a blanket allowance for untrusted/user-supplied SVGs.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
