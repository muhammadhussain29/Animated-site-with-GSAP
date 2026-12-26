// Set by scripts/build-pages.mjs for the GitHub Pages build.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH;

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  ...(basePath ? { basePath, output: "export", trailingSlash: true } : {}),
};

export default nextConfig;
