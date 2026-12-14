import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  env: {
    // Shown in the footer as the date the site was last deployed.
    BUILD_DATE: new Date().toISOString().slice(0, 10),
  },
  // Route internally without creating a second HTTP request to a different host.
  rewrites() {
    return [
      { source: "/", destination: "/en" },
      { source: "/projects/:slug", destination: "/en/projects/:slug" },
      { source: "/notes/:slug", destination: "/en/notes/:slug" },
    ];
  },
  redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      {
        source: "/en/projects/:slug",
        destination: "/projects/:slug",
        permanent: true,
      },
      {
        source: "/en/notes/:slug",
        destination: "/notes/:slug",
        permanent: true,
      },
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
