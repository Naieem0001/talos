import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";

/** Directory containing this config (`web/`) — correct file tracing when repo has multiple lockfiles. */
const webRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  serverExternalPackages: ["pdf-parse"],
  outputFileTracingRoot: webRoot,
  // Keep local app/api routes local. Rewriting to localhost:3000 from the same
  // app causes self-proxy loops and hung requests in single-app dev setup.
  async rewrites() {
    return [];
  },
  webpack: (config, { dev }) => {
    if (dev) {
      // Avoid disk cache allocation spikes on constrained Windows environments.
      config.cache = false;
    }
    return config;
  },
};

export default nextConfig;
