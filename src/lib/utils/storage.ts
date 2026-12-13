import { BACKEND_URL } from "$app/env/public";

export function storageUrl(path: string) {
  path = path.startsWith("/") ? path.slice(1) : path;
  return `${BACKEND_URL}/storage/${path}`.replaceAll(/\/\+/g, "/");
}
