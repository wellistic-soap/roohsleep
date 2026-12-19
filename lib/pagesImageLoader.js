// Used only by the GitHub Pages build (see next.config.mjs). Serves images
// straight from /public, prefixed with the Pages base path. The width query
// is ignored by the static host; it only keeps srcset entries distinct.
export default function pagesImageLoader({ src, width }) {
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  return `${base}${src}?w=${width}`;
}
