/**
 * Layout of the "Anovate - Showcase" Figma prototype, decoded from the .fig file.
 * All numbers are Figma design units on the 1440px-wide frame.
 *
 * Each card is a two-state component: the app's key (splash) screen, which swaps to the
 * app's inner screen inside an iPhone 13 Pro mockup on hover (Figma: MOUSE_ENTER / SWAP_STATE,
 * dissolve 1.25s spring; MOUSE_LEAVE swaps back).
 */
export type ShowcaseCard = { id: string; app: string; key: string; design: string; keyAlt: string; designAlt: string };

export const SHOWCASE = {
  frameWidth: 1440,
  background: "#d7ffed",
  card: { w: 381, h: 771, step: 824 },
  /** Key screen: 342×739 at (20,16), radius 42.67, glow 0 0 128px rgba(128,128,128,.2) */
  keyScreen: { x: 20, y: 16, w: 342, h: 739, radius: 42.67 },
  /** Device variant: frame image stretched to 381×771, design masked at (21,18) 340×735 */
  design: { x: 21, y: 18, w: 340, h: 735, radius: 48 },
} as const;

const img = (hash: string) => `/showcase/${hash}.webp`;
const card = (id: string, app: string, key: string, design: string): ShowcaseCard => ({
  id,
  app,
  key: img(key),
  design: img(design),
  keyAlt: `${app} app key screen`,
  designAlt: `${app} app screen in an iPhone mockup`,
});

/** Columns left to right: x position and vertical offset in design units, cards top to bottom. */
export const showcaseColumns: { x: number; y: number; cards: ShowcaseCard[] }[] = [
  {
    x: 96,
    y: 16,
    cards: [
      card("c7", "Artists Log", "25270806", "cc36191f"),
      card("c9", "FitNuo", "f3b4fdcd", "47f6f6a3"),
      card("c12", "Logi-Link", "fbd50d17", "f9e571a1"),
    ],
  },
  {
    x: 530,
    y: 412,
    cards: [
      card("c3", "AfriLuv", "1c8df791", "4468de58"),
      card("c10", "Lukanic", "a80d2868", "94680f8c"),
      card("c13", "Healthcare Pro", "19ad18b9", "4b8f4ed5"),
      card("c15", "Travel", "15e9103d", "771bd11d"),
    ],
  },
  {
    x: 964,
    y: 0,
    cards: [
      card("c8", "ScanOpp", "53bdb80d", "8e15a9b2"),
      card("c11", "Stitches", "2abcef73", "cf30bb81"),
      card("c14", "Snapeats", "c359605b", "64af8c93"),
    ],
  },
];
