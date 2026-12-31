import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  reactCompiler: true,
  async redirects() {
    return [
      { source: "/preview", destination: "/", permanent: false },
      { source: "/preview/notes/:slug", destination: "/notes/:slug", permanent: false },
      { source: "/preview/nexus", destination: "https://nexus-integration.vercel.app/", permanent: false },
    ];
  },
};

export default nextConfig;
