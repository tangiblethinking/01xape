/** Public base path the app is served under (e.g. uxapex.com/aeo). */
export const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Prefix a root-absolute path with the app's base path. */
export function withBase(path: string): string {
  if (path === "/") return BASE_PATH || "/";
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
