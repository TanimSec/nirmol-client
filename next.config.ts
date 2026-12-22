import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  images: {
    remotePatterns: [
      new URL("https://res.cloudinary.com/**"),
      // Profile pictures of people who log in with Google.
      new URL("https://lh3.googleusercontent.com/**"),
    ],
  },
  partialPrefetching: true,
  headers: async () => [
    {
      source: "/:path*",
      headers: [
        // No other site may show these pages in a frame and trick someone into clicking.
        { key: "X-Frame-Options", value: "DENY" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    },
  ],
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
