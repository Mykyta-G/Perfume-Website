/*
  GitHub Pages serves this repo from /Perfume-Website/, not from the domain
  root, so every absolute path ("/img/x.jpg") would resolve to the wrong place
  and 404. Astro only rewrites paths in its own asset pipeline — anything you
  hand-write in a src/href attribute is left alone.

  u() joins whatever `base` is configured with a path, normalising slashes so
  it works both at root (Cloudflare, base "/") and under a subpath (Pages).
  It is a compile-time constant, so this costs nothing at runtime.
*/
const BASE = import.meta.env.BASE_URL;

export const u = (path: string) =>
  `${BASE.replace(/\/$/, '')}/${String(path).replace(/^\//, '')}`;
