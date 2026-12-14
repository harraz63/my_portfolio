import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  env: {
    // Shown in the footer as the date the site was last deployed.
    BUILD_DATE: new Date().toISOString().slice(0, 10),
  },
  redirects() {
    return [
      {
        source: "/projects/ganzo",
        destination: "/projects/kfs-edu",
        permanent: true,
      },
      {
        source: "/ar/projects/ganzo",
        destination: "/ar/projects/kfs-edu",
        permanent: true,
      },
    ];
  },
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
