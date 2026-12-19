// Vercel builds the app as-is. The GitHub Pages workflow sets GITHUB_PAGES=true
// to produce a static copy served under /roohsleep (the repo name).
const pages = process.env.GITHUB_PAGES === "true";
const basePath = "/roohsleep";

/** @type {import('next').NextConfig} */
const nextConfig = pages
  ? {
      output: "export",
      basePath,
      trailingSlash: true,
      // next/image does not add basePath to src, so a small loader does it.
      images: { loader: "custom", loaderFile: "./lib/pagesImageLoader.js" },
      env: { NEXT_PUBLIC_BASE_PATH: basePath },
    }
  : {};

export default nextConfig;
