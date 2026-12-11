import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    serverActions: {
      bodySizeLimit: "5mb",
    },
    agentUpgrade: "security",
  },
  reactCompiler: true,
};

export default nextConfig;
