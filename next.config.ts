import type { NextConfig } from "next";
import { nexusDomain } from "./src/app/_portfolio/work";

const nextConfig: NextConfig = {
  devIndicators: false,
  reactCompiler: true,
  async redirects() {
    return [
      { source: "/preview", destination: "/", permanent: false },
      { source: "/preview/notes/:slug", destination: "/notes/:slug", permanent: false },
      { source: "/preview/nexus", destination: `https://${nexusDomain}/`, permanent: false },
    ];
  },
};

export default nextConfig;
