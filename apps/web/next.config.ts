import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: "standalone",
  // Tell nft the monorepo root so it traces the full pnpm virtual store
  // (including package.json for every dep) and reconstructs paths correctly.
  outputFileTracingRoot: path.join(__dirname, "../../"),
};

export default nextConfig;
