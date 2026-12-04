// ============================================================
// PeaceLand shop catalog
//
// Shown on /shop and /shop/<slug>. Buying happens on Bandcamp:
// every buy button links to the release's `bandcamp` page.
//
// Prices are in cents (2500 = $25.00) and are display-only; keep them
// in step with Bandcamp. `price: null` shows "price tba".
// Set `soldOut: true` to mark a format sold out.
// ============================================================

export const products = [
  {
    slug: "nujje",
    artist: "Trip Shrubb",
    title: "NÜJJE!",
    catalogNumber: "PLR-001",
    releaseDate: "Nov 6th 2026",
    image: "/nujje_cover.jpg",
    bandcamp: "https://peaceland.bandcamp.com/album/n-jje",
    summary:
      "Trip Shrubb's reimagining of his copy of the first Neu! album.",
    description: [
      "NÜJJE! is Trip Shrubb's reimagining of Neu!'s debut album: not a replica, not a restoration, but a record built from the feeling of encountering that music and carrying it somewhere else.",
      "Trip Shrubb is the project of Michael Beckett, whose work has previously appeared on Faitiche.",
    ],
    // One group per side; `side` is optional, e.g.
    // { side: "Side A", tracks: ["track one (3:32)", "track two (4:58)"] },
    tracklist: [
      {
        tracks: [
          "Gundagschmundag (7:31)",
          "Bessoners Angebott (6:11)",
          "Wittesei (5:21)",
          "Inne Glücke (5:37)",
          "Beueseland (5:51)",
          "Leuwer Hanning (8:50)",
        ],
      },
    ],
    // Credits, one line each, e.g. "mastered by ..."
    credits: [],
    variants: [{ label: "LP", price: 2500, soldOut: false }],
  },
];

export function formatMoney(cents) {
  if (!Number.isInteger(cents)) return "tba";
  return `$${(cents / 100).toFixed(2)}`;
}
