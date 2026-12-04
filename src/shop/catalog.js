// ============================================================
// PeaceLand shop catalog
//
// This file is read by BOTH the website and the PayPal checkout
// functions in /api, so the prices here are the prices people pay.
//
// Prices are in cents: 2600 = $26.00.
// A variant with `price: null` shows "price tba" and can't be bought.
// Set `soldOut: true` to mark a variant sold out.
// ============================================================

export const currency = "USD";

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
    // TODO: credits, one line each, e.g. "mastered by ..."
    credits: [],
    variants: [
      { id: "nujje-lp", label: "LP", price: 2500, soldOut: false },
    ],
  },
];

// Flat shipping per order (one or more items), like Faitiche.
// The buyer picks a region in the cart; PayPal checks that the
// shipping address matches before taking payment.
// `countries: null` means "every country not listed in another region".
// To ship abroad, add e.g.:
//   { id: "world", label: "Rest of world", countries: null, rate: 2500 },
export const shippingRegions = [
  { id: "us", label: "United States", countries: ["US"], rate: 1200 },
];

export const maxQuantityPerItem = 10;

export function findVariant(variantId) {
  for (const product of products) {
    const variant = product.variants.find((v) => v.id === variantId);
    if (variant) return { product, variant };
  }
  return null;
}

export function findRegion(regionId) {
  return shippingRegions.find((region) => region.id === regionId) || null;
}

export function regionForCountry(countryCode) {
  const code = String(countryCode || "").toUpperCase();
  return (
    shippingRegions.find((r) => r.countries && r.countries.includes(code)) ||
    shippingRegions.find((r) => r.countries === null) ||
    null
  );
}

export function isPurchasable(variant) {
  return Number.isInteger(variant.price) && variant.price > 0 && !variant.soldOut;
}

export function formatMoney(cents) {
  if (!Number.isInteger(cents)) return "tba";
  return `$${(cents / 100).toFixed(2)}`;
}

// Prices a cart. Used by the cart page for display and by the
// server to build the PayPal order, so both always agree.
export function priceCart(items, regionId) {
  const errors = [];
  const lines = [];

  if (!Array.isArray(items) || items.length === 0) {
    errors.push("Your cart is empty.");
  }

  for (const item of Array.isArray(items) ? items : []) {
    const found = findVariant(item && item.variantId);
    const qty = item && item.qty;

    if (!found) {
      errors.push("An item in your cart is no longer available.");
      continue;
    }

    const { product, variant } = found;
    const name = `${product.artist} – ${product.title} (${variant.label})`;

    if (!Number.isInteger(qty) || qty < 1 || qty > maxQuantityPerItem) {
      errors.push(`Invalid quantity for ${name}.`);
      continue;
    }

    if (variant.soldOut) {
      errors.push(`${name} is sold out.`);
      continue;
    }

    if (!isPurchasable(variant)) {
      errors.push(`${name} isn't available to buy yet.`);
      continue;
    }

    lines.push({
      product,
      variant,
      name,
      qty,
      unit: variant.price,
      total: variant.price * qty,
    });
  }

  const region = findRegion(regionId);

  if (!region) {
    errors.push("Choose a shipping region.");
  } else if (!Number.isInteger(region.rate)) {
    errors.push(`Shipping to ${region.label} isn't set up yet.`);
  }

  const subtotal = lines.reduce((sum, line) => sum + line.total, 0);
  const shipping = region && Number.isInteger(region.rate) ? region.rate : 0;

  return {
    ok: errors.length === 0,
    errors,
    lines,
    region,
    subtotal,
    shipping,
    total: subtotal + shipping,
  };
}
