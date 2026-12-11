import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentUpgrade: "security",
    serverActions: {
      bodySizeLimit: "5mb"
    }
  },
  reactCompiler: true,
};

export default nextConfig;
