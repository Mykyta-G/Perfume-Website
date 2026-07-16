/*
  PLACEHOLDER OPERATIONS DATA. Invented, deterministic (no Math.random, so the
  charts don't reshuffle on every build), and never written back anywhere.
*/

/** Last 14 days of orders + revenue. */
export const daily = [
  { d: '03/07', orders: 4, sek: 6600 },
  { d: '04/07', orders: 7, sek: 11550 },
  { d: '05/07', orders: 3, sek: 4950 },
  { d: '06/07', orders: 9, sek: 15000 },
  { d: '07/07', orders: 12, sek: 19800 },
  { d: '08/07', orders: 6, sek: 9900 },
  { d: '09/07', orders: 5, sek: 8250 },
  { d: '10/07', orders: 11, sek: 18150 },
  { d: '11/07', orders: 14, sek: 23350 },
  { d: '12/07', orders: 8, sek: 13200 },
  { d: '13/07', orders: 10, sek: 16750 },
  { d: '14/07', orders: 16, sek: 26400 },
  { d: '15/07', orders: 13, sek: 21450 },
  { d: '16/07', orders: 18, sek: 30100 },
];

/** Payment mix — the split that drives which PSP is worth wiring first. */
export const payMix = [
  { k: 'Swish', pct: 41 },
  { k: 'Kort', pct: 34 },
  { k: 'Klarna', pct: 25 },
];

export const orders = [
  { id: '#1042', who: 'A. Lindqvist', items: 'EMBER', sek: 1650, pay: 'Swish', state: 'Ny' },
  { id: '#1041', who: 'M. Sandberg', items: 'RIND · PITH', sek: 3300, pay: 'Kort', state: 'Packad' },
  { id: '#1040', who: 'J. Öberg', items: 'LEES', sek: 1750, pay: 'Klarna', state: 'Skickad' },
  { id: '#1039', who: 'S. Hedlund', items: 'EMBER · RIND', sek: 3300, pay: 'Swish', state: 'Skickad' },
  { id: '#1038', who: 'K. Nyström', items: 'PITH', sek: 1650, pay: 'Swish', state: 'Levererad' },
];

export const messages = [
  {
    from: 'A. Lindqvist',
    subject: 'När kommer BRINE tillbaka?',
    body: 'Hej! Jag har väntat på BRINE i några veckor. Finns det någon väntelista jag kan hamna på?',
    at: 'för 12 min',
    unread: true,
  },
  {
    from: 'M. Sandberg',
    subject: 'Retur av RIND',
    body: 'Hej, jag vill utnyttja ångerrätten på min RIND. Förseglingen är obruten. Hur gör jag?',
    at: 'för 2 tim',
    unread: true,
  },
  {
    from: 'Doftbutiken Göteborg',
    subject: 'Återförsäljning',
    body: 'Vi skulle vilja ta in er i vår butik på Magasinsgatan. Har ni grossistpriser?',
    at: 'igår',
    unread: true,
  },
  {
    from: 'J. Öberg',
    subject: 'Tack',
    body: 'EMBER är precis vad jag letat efter. Kommer köpa igen.',
    at: '2 dagar sedan',
    unread: false,
  },
];
