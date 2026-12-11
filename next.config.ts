import type { NextConfig } from "next";

// studio.jaypokale.me is this same project: its home is the /automation page, and the
// services pages redirect there from jaypokale.me. Matched by host, so pages stay static.
const STUDIO_HOST = "studio.jaypokale.me";
const onStudio = [{ type: "host" as const, value: STUDIO_HOST }];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/automation", missing: onStudio, destination: `https://${STUDIO_HOST}/`, permanent: true },
      { source: "/n8n-workflow-checker", missing: onStudio, destination: `https://${STUDIO_HOST}/n8n-workflow-checker`, permanent: true },
      { source: "/automation", has: onStudio, destination: "/", permanent: true },
      { source: "/writing/:path*", has: onStudio, destination: "https://jaypokale.me/writing/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return { beforeFiles: [{ source: "/", has: onStudio, destination: "/automation" }], afterFiles: [], fallback: [] };
  },
  // GitHub avatars, resized and served from this domain
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "github.com" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
    ],
  },
};

export default nextConfig;
