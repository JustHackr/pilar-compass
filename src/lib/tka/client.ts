export function tkaFetchInit(init: RequestInit = {}): RequestInit {
  const headers = new Headers(init.headers);
  if (!headers.has("Cache-Control")) headers.set("Cache-Control", "no-store");
  return { ...init, headers, credentials: "same-origin" };
}

/** POST activity without Next's no-store fetch cache, which can refetch the current RSC page. */
export function logClientActivity(
  type: string,
  path: string,
  detail?: string,
): void {
  const headers = new Headers();
  headers.set("Content-Type", "application/json");
  void fetch("/api/activity", {
    method: "POST",
    headers,
    credentials: "same-origin",
    body: JSON.stringify({ type, path, detail }),
    keepalive: true,
  });
}
