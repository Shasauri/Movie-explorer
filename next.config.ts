import type { NextConfig } from "next";
import { hostname } from "os";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol : "https",
        hostname : "cdn.myanimelist.net",
        pathname : "/**"
      },
    ],
  }
};

export default nextConfig;
