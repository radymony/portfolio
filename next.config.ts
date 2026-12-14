import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  const development = phase === PHASE_DEVELOPMENT_SERVER;
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? (development ? "" : "/portfolio");

  return {
    output: development ? undefined : "export",
    basePath,
    env: { NEXT_PUBLIC_BASE_PATH: basePath },
    images: { unoptimized: true },
    trailingSlash: true,
    ...(development && !basePath && {
      redirects: async () => [
        { source: "/portfolio/", destination: "/", permanent: false },
      ],
    }),
  };
}
