/**
 * Base path the site is served from. Empty locally; set to "/<repo-name>" by
 * the GitHub Pages workflow so the exported site works from a subdirectory.
 * Keep this in sync with `basePath` in next.config.ts (both read the same var).
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Resolve a file in `public/` to a URL that works under any base path. */
export function asset(file: string) {
  return `${basePath}/${file.replace(/^\//, "")}`;
}
