import { readFileSync } from "fs";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  appDir: true,
  reactStrictMode: true,
  // Enable HTTPS for development
  experimental: {
    https: true,
  },
  // Optional: Custom server configuration for HTTPS
  server:
    process.env.NODE_ENV === "development"
      ? {
          https: {
            key: process.env.HTTPS_KEY_PATH
              ? readFileSync(process.env.HTTPS_KEY_PATH)
              : undefined,
            cert: process.env.HTTPS_CERT_PATH
              ? readFileSync(process.env.HTTPS_CERT_PATH)
              : undefined,
          },
        }
      : undefined,
};

export default nextConfig;
