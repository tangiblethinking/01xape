import { createRouter } from "@tanstack/react-router";
import { AppErrorComponent } from "@/lib/error-component";
import { BASE_PATH } from "@/lib/base-path";
import { routeTree } from "./routeTree.gen";

/**
 * Mounts the router under BASE_PATH. Unlike the built-in basepath rewrite,
 * the home page is emitted as "/aeo" rather than "/aeo/".
 */
const basePathRewrite = {
  input: ({ url }: { url: URL }) => {
    const path = url.pathname;
    if (path === BASE_PATH) url.pathname = "/";
    else if (path.startsWith(`${BASE_PATH}/`)) url.pathname = path.slice(BASE_PATH.length);
    return url;
  },
  output: ({ url }: { url: URL }) => {
    url.pathname = url.pathname === "/" ? BASE_PATH : `${BASE_PATH}${url.pathname}`;
    return url;
  },
};

export function getRouter() {
  return createRouter({
    routeTree,
    rewrite: BASE_PATH ? basePathRewrite : undefined,
    defaultErrorComponent: AppErrorComponent,
  });
}
