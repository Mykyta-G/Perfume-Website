/*
  Client-side cart. localStorage only — there is no server, no payment, no
  order. It exists so the demo feels alive rather than showing a permanent
  "Cart (0)". Every price shown here is placeholder.
*/

export type Line = { slug: string; qty: number };

const KEY = 'pos.cart';

export const read = (): Line[] => {
  try {
    const raw = localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((l) => l && typeof l.slug === 'string') : [];
  } catch {
    return [];
  }
};

export const write = (lines: Line[]) => {
  localStorage.setItem(KEY, JSON.stringify(lines));
  document.dispatchEvent(new CustomEvent('cart:change', { detail: lines }));
};

export const add = (slug: string, qty = 1) => {
  const lines = read();
  const hit = lines.find((l) => l.slug === slug);
  if (hit) hit.qty += qty;
  else lines.push({ slug, qty });
  write(lines);
};

export const setQty = (slug: string, qty: number) => {
  const lines = read().filter((l) => (l.slug === slug ? qty > 0 : true));
  const hit = lines.find((l) => l.slug === slug);
  if (hit) hit.qty = qty;
  write(lines);
};

export const remove = (slug: string) => write(read().filter((l) => l.slug !== slug));

export const count = () => read().reduce((n, l) => n + l.qty, 0);
