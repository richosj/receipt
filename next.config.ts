import type { NextConfig } from "next";

/**
 * GitHub Pages: BASE_PATH=/receipt STATIC_EXPORT=true npm run build
 * 로컬 dev: npm run dev — basePath/export 미적용 (localhost:3000)
 */
const isPagesBuild = process.env.STATIC_EXPORT === "true";
const basePath = isPagesBuild ? (process.env.BASE_PATH ?? "") : "";

const nextConfig: NextConfig = {
  ...(isPagesBuild ? { output: "export" as const } : {}),
  ...(basePath
    ? {
        basePath,
        assetPrefix: `${basePath}/`,
      }
    : {}),
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
