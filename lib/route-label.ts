/** Destination name for a pathname, e.g. "/projects/x" -> "Work". */
export function routeLabel(pathname: string): string {
  if (pathname === "/") return "Home"
  if (isProjectsRoute(pathname)) return "Work"
  return ""
}

export const isProjectsRoute = (p: string) =>
  p === "/projects" || /^\/projects\/[^/]+$/.test(p)

/** The stair wipe plays on every pathname change except within /projects. */
export function shouldWipe(prev: string, next: string): boolean {
  if (prev === next) return false
  return !(isProjectsRoute(prev) && isProjectsRoute(next))
}
