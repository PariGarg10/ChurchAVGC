/**
 * Prefixes an app-absolute path ("/privacy-policy", "/#contact") with the deploy base.
 * Base is "/" on Lovable/Vercel and "/faithservices/" in the Bluehost build, so plain
 * <a href> links keep working when the site lives in a sub-folder.
 */
export function withBase(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}
