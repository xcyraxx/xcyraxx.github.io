import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
  },
  // The project lives directly under the home directory, so pin the file
  // tracing root to the project to avoid walking the whole home dir.
  outputFileTracingRoot: process.cwd(),
};

export default nextConfig;