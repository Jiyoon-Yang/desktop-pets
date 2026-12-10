import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // next dev가 AGENTS.md를 자동 생성하지 않게 (문서 안내 + 업그레이드 알림 둘 다)
  agentRules: false,
  experimental: { agentUpgrade: false },
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
