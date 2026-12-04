import { BASE_URL } from "@/lib/constants";

function sanitizeOgKey(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, "-")
    .replace(/-+/g, "-");
}

export function getOgImageUrlByPath(pathOrUrl: string): string {
  let pathname = pathOrUrl;

  if (/^https?:\/\//i.test(pathOrUrl)) {
    pathname = new URL(pathOrUrl).pathname;
  }

  const normalizedPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const segments = normalizedPath.split("/").filter(Boolean);
  const baseName = segments.length > 0 ? segments.join(".") : "home";
  const fileName = `${sanitizeOgKey(baseName)}.jpg`;

  return `${BASE_URL}/og-images/${fileName}`;
}
