import type { NextConfig } from "next";

// Sub-path the site is served from: "/<repo-name>" for a GitHub Pages project
// site (set automatically by the workflow in docs/github-pages.yml), empty for
// a custom domain or the root of any other host.
// Example: NEXT_PUBLIC_BASE_PATH=/portfolio npm run build
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  // Static HTML export: `npm run build` writes a deployable site to `out/`.
  // Remove this line if you later add server features (API routes, auth, ...).
  output: "export",
  basePath,
  // Every route becomes a folder with an index.html, which all static hosts serve.
  trailingSlash: true,
  // next/image optimization needs a server; the template uses inline SVG only.
  images: { unoptimized: true },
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
