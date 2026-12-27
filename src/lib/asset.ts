/**
 * URL of a file in public/. Next adds the basePath to links and to its own
 * assets, but not to plain <img> and <video> sources.
 */
export function assetUrl(path: string) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;
}
