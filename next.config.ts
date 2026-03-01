import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // @ts-expect-error next 15 strictly types nextconfig
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
};

export default nextConfig;
