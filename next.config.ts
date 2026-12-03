import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Kein cacheComponents: Viele Ansichten rechnen mit dem heutigen Datum und dem Lernstand auf dem Gerät.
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
