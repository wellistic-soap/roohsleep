import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // This app lives inside another project's repo. Pin the root here so Next
  // does not walk up and treat the parent folder as the workspace.
  turbopack: { root: here },
  outputFileTracingRoot: here,
};

export default nextConfig;
