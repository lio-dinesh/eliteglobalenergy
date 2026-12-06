import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the Next.js "N" dev-tools badge (only ever shown in `npm run dev`)
  devIndicators: false,
  images: {
    // Unsplash photos are resized by Unsplash's CDN; local files are served directly (see the loader file)
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
};

export default nextConfig;
