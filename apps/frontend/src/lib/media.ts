/**
 * Resolves relative media paths (e.g., from the API Gateway) to absolute URLs
 * that can be rendered in the browser.
 */
export function getMediaUrl(path: string | null | undefined): string {
  if (!path) return "";

  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("data:")) {
    return path;
  }

  const cleanPath = path.startsWith("/") ? path : `/${path}`;

  // Static assets in Next.js public/
  if (cleanPath === "/nikhil-profile.png" || cleanPath.startsWith("/images/")) {
    return cleanPath;
  }

  // On deployed environments (Netlify), avoid pointing to localhost:4000
  if (typeof window !== "undefined" && window.location.hostname !== "localhost") {
    const prodApi = process.env.NEXT_PUBLIC_API_URL;
    if (prodApi && !prodApi.startsWith("/")) {
      return `${prodApi.replace(/\/graphql$/, "")}${cleanPath}`;
    }
    return cleanPath;
  }

  const API_URL = process.env.NEXT_PUBLIC_API_URL?.replace(/\/graphql$/, "") || "http://localhost:4000";
  return `${API_URL}${cleanPath}`;
}
