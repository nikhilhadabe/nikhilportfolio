/**
 * Resolves relative media paths (e.g., from the API Gateway) to absolute URLs
 * that can be rendered in the browser.
 */
export function getMediaUrl(path: string | null | undefined): string {
  if (!path) return "";
  
  // If it's already an absolute URL (http/https), return it
  if (path.startsWith('http://') || path.startsWith('https://') || path.startsWith('data:')) {
    return path;
  }

  // Prepend the API URL for local uploads (e.g., /uploads/...)
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
  
  // Ensure we don't double slash
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  
  return `${API_URL}${cleanPath}`;
}
