/*
  PLACEHOLDER IDENTITY — everything here is invented. Change `house.name` and
  the catalogue; nothing else in the codebase knows these strings.

  He resells fragrance — he does not compose or bottle it. Nothing here may
  claim otherwise: no "our perfumers", no batch numbers, no maceration.
*/

export const house = {
  name: 'Perfumes of Sweden',
  /** Stacked for the hero knockout — 18 characters will not fit on one line. */
  nameLines: ['PERFUMES', 'OF', 'SWEDEN'],
  short: 'PoS',
  origin: 'Stockholm',
  position:
    'Utvalda dofter, hämtade hem till Sverige. Vi gör dem inte — vi väljer dem, och vi säljer bara det vi själva bär.',
  email: 'hej@perfumesofsweden.example',
  org: '559XXX-XXXX',
};

/** Promo strip. Edit or set on:false — it disappears cleanly, no layout hole. */
export const promo = {
  on: true,
  text: '40% på RIND till söndag',
  note: 'Fri frakt över 800 kr',
  href: '/f/rind/',
};

export type Fragrance = {
  slug: string;
  name: string;
  summary: string;
  concentration: string;
  volume: string;
  priceSek: number;
  scene: string;
  notes: string[];
  /** Placeholder inventory — drives the admin view and the stock badges. */
  stock: number;
  /** Shown in the editorial slot on the home page. Toggled from the dashboard. */
  featured?: boolean;
  /** Units sold, placeholder. Drives the admin ranking. */
  sold: number;
};

export const catalogue: Fragrance[] = [
  {
    slug: 'rind',
    name: 'RIND',
    summary: 'bergamot · iris · sandalwood',
    concentration: 'Eau de Parfum',
    volume: '50 ml',
    priceSek: 1650,
    scene:
      'Citrus peel, not citrus fruit. It opens sharp and cold, then spends the rest of the day turning quietly into wood.',
    notes: ['bergamot', 'pink pepper', 'petitgrain', 'neroli', 'iris', 'orris butter', 'sandalwood', 'cedar'],
    stock: 24,
    sold: 118,
  },
  {
    slug: 'ember',
    name: 'EMBER',
    summary: 'birch tar · incense · leather',
    concentration: 'Eau de Parfum',
    volume: '50 ml',
    priceSek: 1650,
    scene:
      'Smoke that has settled rather than smoke that is rising. Warm, dry, and closer to the skin than you expect.',
    notes: ['birch tar', 'black pepper', 'incense', 'labdanum', 'leather', 'vetiver', 'benzoin'],
    stock: 6,
    sold: 203,
    featured: true,
  },
  {
    slug: 'brine',
    name: 'BRINE',
    summary: 'sea salt · kelp · wet stone',
    concentration: 'Eau de Parfum',
    volume: '50 ml',
    priceSek: 1650,
    scene:
      'Cold, mineral and faintly green. The smell of the water, not the beach — no coconut, no sunscreen, no holiday.',
    notes: ['sea salt', 'kelp', 'grapefruit', 'wet stone', 'ambergris', 'moss', 'musk'],
    stock: 0,
    sold: 91,
  },
  {
    slug: 'lees',
    name: 'LEES',
    summary: 'yeast · bruised apple · oak',
    concentration: 'Eau de Parfum',
    volume: '50 ml',
    priceSek: 1750,
    scene:
      'Bread and fruit and something turning. It should read as a flaw and instead reads as depth.',
    notes: ['bruised apple', 'yeast', 'chamomile', 'oak', 'hay', 'tonka', 'sandalwood'],
    stock: 31,
    sold: 47,
  },
  {
    slug: 'pith',
    name: 'PITH',
    summary: 'bitter orange · wormwood · vetiver',
    concentration: 'Eau de Parfum',
    volume: '50 ml',
    priceSek: 1650,
    scene:
      'The bitter white under the peel that everyone throws away, kept in on purpose. The only part of the fruit that argues back.',
    notes: ['bitter orange', 'grapefruit peel', 'wormwood', 'geranium', 'vetiver', 'oakmoss'],
    stock: 12,
    sold: 64,
  },
];

export const bySlug = (s: string) => catalogue.find((f) => f.slug === s);
export const sek = (n: number) => `${n.toLocaleString('sv-SE')} kr`;

export const stockState = (n: number) =>
  n === 0 ? 'Slutsåld' : n <= 8 ? `Endast ${n} kvar` : 'I lager';
