import React from "react";
import { Footer, Header } from "../layout.jsx";
import { formatMoney, products } from "./catalog.js";

const buttonClass =
  "inline-block border-2 border-black px-4 py-2 text-[14px] font-bold lowercase hover:bg-black hover:text-[#eeeeea]";

function PageShell({ children }) {
  return (
    <main className="min-h-screen text-[#171717] selection:bg-black selection:text-white">
      <div className="mx-auto max-w-[1180px] px-5 py-7">
        <Header />
        {children}
        <Footer />
      </div>
    </main>
  );
}

function productFormats(product) {
  return product.variants.map((variant) => variant.label).join(" / ");
}

function productSoldOut(product) {
  return product.variants.every((variant) => variant.soldOut);
}

function productPriceLabel(product) {
  if (productSoldOut(product)) return "sold out";
  const prices = product.variants
    .filter((variant) => !variant.soldOut && Number.isInteger(variant.price))
    .map((variant) => variant.price);
  if (prices.length === 0) return "price tba";
  const min = Math.min(...prices);
  return prices.length > 1 ? `from ${formatMoney(min)}` : formatMoney(min);
}

export function ShopPage() {
  return (
    <PageShell>
      <section className="mb-10 grid grid-cols-1 gap-8 pb-8 md:grid-cols-3">
        <div className="text-[15px] font-bold leading-snug lowercase">
          <p>shop</p>
        </div>

        <div className="text-[18px] leading-snug md:col-span-2">
          <p>
            Records, tapes, and physical editions from PeaceLand Records. All
            orders go through bandcamp.
          </p>
        </div>
      </section>

      <section className="mb-14 grid grid-cols-1 gap-x-8 gap-y-14 border-t-2 border-black pt-8 md:grid-cols-3">
        {products.map((product) => (
          <article key={product.slug} className="text-[15px] leading-snug">
            <a
              href={`/shop/${product.slug}`}
              className="mb-3 block aspect-square w-full overflow-hidden bg-black/10"
            >
              <img
                src={product.image}
                alt={`${product.artist} – ${product.title}`}
                className="h-full w-full object-cover"
              />
            </a>

            <h2 className="mb-2 text-[18px] font-bold leading-tight">
              <a
                href={`/shop/${product.slug}`}
                className="underline decoration-transparent underline-offset-4 hover:decoration-current"
              >
                {product.artist}: {product.title}
              </a>
            </h2>

            <p className="mb-3">{product.summary}</p>

            <p>Format: {productFormats(product)}</p>
            <p>Release: {product.releaseDate}</p>

            <div className="mt-3 flex items-center justify-between border-t border-black/40 pt-3 text-[13px]">
              <span className="tabular-nums">{productPriceLabel(product)}</span>
              <a href={product.bandcamp} className={buttonClass}>
                buy on bandcamp
              </a>
            </div>
          </article>
        ))}
      </section>
    </PageShell>
  );
}

export function ProductPage({ product }) {
  return (
    <PageShell>
      <article className="mb-14 grid grid-cols-1 gap-8 md:grid-cols-3">
        <aside className="text-[15px] leading-snug">
          <p className="mb-2">Release: {product.releaseDate}</p>
          {product.catalogNumber && <p>{product.catalogNumber}</p>}
          <p className="font-bold">{productFormats(product)}</p>
          <p>{product.artist}</p>

          <div className="mt-6 border-t-2 border-black pt-4">
            <p className="mb-2 font-bold lowercase">format</p>
            <ul className="mb-4">
              {product.variants.map((variant) => (
                <li key={variant.label} className="flex justify-between py-1">
                  <span>{variant.label}</span>
                  <span className="tabular-nums">
                    {variant.soldOut ? "sold out" : formatMoney(variant.price)}
                  </span>
                </li>
              ))}
            </ul>

            <a href={product.bandcamp} className={buttonClass}>
              buy on bandcamp
            </a>
          </div>
        </aside>

        <div className="md:col-span-2">
          <h1 className="mb-5 text-[28px] font-bold leading-tight sm:text-[34px]">
            {product.artist}: {product.title}
          </h1>

          <div className="mb-8 w-full overflow-hidden bg-black/10">
            <a href={product.bandcamp}>
              <img
                src={product.image}
                alt={`${product.artist} – ${product.title}`}
                className="w-full object-cover"
              />
            </a>
          </div>

          <div className="space-y-5 text-[16px] leading-snug">
            {product.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {product.tracklist.length > 0 && (
            <div className="mt-8 border-t-2 border-black pt-5 text-[15px] leading-snug">
              <p className="mb-3 font-bold lowercase">tracklist</p>
              {product.tracklist.map((side) => (
                <div key={side.side || "tracks"} className="mb-4">
                  {side.side && <p className="mb-1">{side.side}:</p>}
                  <ol className="list-decimal pl-6">
                    {side.tracks.map((track) => (
                      <li key={track}>{track}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          )}

          {product.credits.length > 0 && (
            <div className="mt-8 border-t border-black/40 pt-5 text-[14px] leading-snug">
              {product.credits.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          )}
        </div>
      </article>
    </PageShell>
  );
}

export function findProduct(slug) {
  return products.find((product) => product.slug === slug) || null;
}
