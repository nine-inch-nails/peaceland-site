import React, { useEffect, useRef, useState } from "react";
import { contactEmail, Footer, Header } from "../layout.jsx";
import {
  currency,
  formatMoney,
  isPurchasable,
  maxQuantityPerItem,
  priceCart,
  products,
  regionForCountry,
  shippingRegions,
} from "./catalog.js";
import {
  addToCart,
  clearCart,
  removeFromCart,
  setQuantity,
  setRegion,
  useCart,
} from "./cart.js";

const paypalClientId = import.meta.env.VITE_PAYPAL_CLIENT_ID;

const buttonClass =
  "inline-block border-2 border-black px-4 py-2 text-[14px] font-bold lowercase hover:bg-black hover:text-[#eeeeea] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-transparent disabled:hover:text-current";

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
  const prices = product.variants
    .filter(isPurchasable)
    .map((variant) => variant.price);
  if (prices.length === 0) return productSoldOut(product) ? "sold out" : "price tba";
  const min = Math.min(...prices);
  return prices.length > 1 ? `from ${formatMoney(min)}` : formatMoney(min);
}

function ShippingRates() {
  return (
    <div className="text-[14px] leading-snug">
      <p className="mb-2 font-bold lowercase">shipping</p>
      <p className="mb-2">Flat rate per order, one or more items.</p>
      <ul>
        {shippingRegions.map((region) => (
          <li key={region.id} className="flex justify-between gap-4">
            <span>{region.label}</span>
            <span className="tabular-nums">{formatMoney(region.rate)}</span>
          </li>
        ))}
      </ul>
      {!shippingRegions.some((region) => region.countries === null) && (
        <p className="mt-2">
          Outside the US? Email{" "}
          <a
            href={`mailto:${contactEmail}`}
            className="underline underline-offset-4"
          >
            {contactEmail}
          </a>
          .
        </p>
      )}
    </div>
  );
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
            Physical editions direct from PeaceLand Records. Digital releases
            are on bandcamp.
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
              <a href={`/shop/${product.slug}`} className={buttonClass}>
                {productSoldOut(product) ? "view" : "buy"}
              </a>
            </div>
          </article>
        ))}
      </section>

      <section className="mb-14 grid grid-cols-1 gap-8 border-t-2 border-black pt-5 md:grid-cols-3">
        <div className="md:col-start-1">
          <ShippingRates />
        </div>
      </section>
    </PageShell>
  );
}

export function ProductPage({ product }) {
  const firstAvailable =
    product.variants.find(isPurchasable) || product.variants[0];
  const [variantId, setVariantId] = useState(firstAvailable.id);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const variant =
    product.variants.find((v) => v.id === variantId) || firstAvailable;
  const canBuy = isPurchasable(variant);

  function handleAdd(event) {
    event.preventDefault();
    if (!canBuy) return;
    addToCart(variant.id, qty);
    setAdded(true);
  }

  return (
    <PageShell>
      <article className="mb-14 grid grid-cols-1 gap-8 md:grid-cols-3">
        <aside className="text-[15px] leading-snug">
          <p className="mb-2">Release: {product.releaseDate}</p>
          {product.catalogNumber && <p>{product.catalogNumber}</p>}
          <p className="font-bold">{productFormats(product)}</p>
          <p>{product.artist}</p>

          <form onSubmit={handleAdd} className="mt-6 border-t-2 border-black pt-4">
            <fieldset className="mb-4">
              <legend className="mb-2 font-bold lowercase">format</legend>
              {product.variants.map((v) => (
                <label key={v.id} className="flex items-center gap-2 py-1">
                  <input
                    type="radio"
                    name="variant"
                    value={v.id}
                    checked={variantId === v.id}
                    onChange={() => {
                      setVariantId(v.id);
                      setAdded(false);
                    }}
                    className="accent-black"
                  />
                  <span>{v.label}</span>
                  <span className="ml-auto tabular-nums">
                    {v.soldOut ? "sold out" : formatMoney(v.price)}
                  </span>
                </label>
              ))}
            </fieldset>

            <div className="flex items-center gap-3">
              <label htmlFor="qty" className="sr-only">
                Quantity
              </label>
              <input
                id="qty"
                type="number"
                min="1"
                max={maxQuantityPerItem}
                value={qty}
                onChange={(event) => {
                  setQty(
                    Math.max(
                      1,
                      Math.min(maxQuantityPerItem, Number(event.target.value) || 1),
                    ),
                  );
                  setAdded(false);
                }}
                disabled={!canBuy}
                className="w-16 border-2 border-black bg-transparent px-2 py-2 text-[14px] tabular-nums outline-none disabled:opacity-40"
              />

              <button type="submit" disabled={!canBuy} className={buttonClass}>
                {variant.soldOut
                  ? "sold out"
                  : canBuy
                    ? "add to cart"
                    : "coming soon"}
              </button>
            </div>

            {added && (
              <p className="mt-3 text-[14px]">
                added.{" "}
                <a href="/cart" className="underline underline-offset-4">
                  go to cart
                </a>
              </p>
            )}
          </form>

          {product.bandcamp && (
            <a href={product.bandcamp} className={`${buttonClass} mt-6`}>
              digital: bandcamp
            </a>
          )}

          <div className="mt-8 border-t border-black/40 pt-4">
            <ShippingRates />
          </div>
        </aside>

        <div className="md:col-span-2">
          <h1 className="mb-5 text-[28px] font-bold leading-tight sm:text-[34px]">
            {product.artist}: {product.title}
          </h1>

          <div className="mb-8 w-full overflow-hidden bg-black/10">
            <img
              src={product.image}
              alt={`${product.artist} – ${product.title}`}
              className="w-full object-cover"
            />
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

let paypalSdkPromise;

function loadPayPalSdk() {
  if (!paypalSdkPromise) {
    paypalSdkPromise = new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = `https://www.paypal.com/sdk/js?client-id=${encodeURIComponent(
        paypalClientId,
      )}&currency=${currency}&intent=capture&components=buttons`;
      script.onload = () => resolve(window.paypal);
      script.onerror = () => {
        paypalSdkPromise = undefined;
        reject(new Error("Could not load PayPal."));
      };
      document.head.appendChild(script);
    });
  }
  return paypalSdkPromise;
}

async function postJson(url, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.error || "Something went wrong.");
    error.code = data.code;
    throw error;
  }
  return data;
}

function PayPalCheckout({ cart, onError }) {
  const containerRef = useRef(null);
  const cartRef = useRef(cart);
  cartRef.current = cart;
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let cancelled = false;
    let buttons;

    loadPayPalSdk()
      .then((paypal) => {
        if (cancelled || !containerRef.current) return;

        buttons = paypal.Buttons({
          style: { layout: "vertical", color: "black", shape: "rect" },

          createOrder: async () => {
            onError("");
            const { items, region } = cartRef.current;
            const data = await postJson("/api/paypal/create-order", {
              items,
              region,
            });
            return data.id;
          },

          // Stop the buyer early in the PayPal window if their address
          // doesn't match the shipping region they paid for.
          onShippingAddressChange: (data, actions) => {
            const country = data.shippingAddress?.countryCode;
            const region = regionForCountry(country);
            if (!region || region.id !== cartRef.current.region) {
              return actions.reject(data.errors?.COUNTRY_ERROR);
            }
            return undefined;
          },

          onApprove: async (data, actions) => {
            try {
              const result = await postJson("/api/paypal/capture-order", {
                orderID: data.orderID,
              });
              clearCart();
              const params = new URLSearchParams({ order: result.id });
              if (result.name) params.set("name", result.name);
              window.location.href = `/shop/thanks?${params}`;
            } catch (error) {
              if (error.code === "INSTRUMENT_DECLINED") {
                return actions.restart();
              }
              onError(error.message);
            }
            return undefined;
          },

          onCancel: () => onError(""),

          onError: (error) => {
            onError(
              (error && error.message) ||
                "Something went wrong with PayPal. Please try again.",
            );
          },
        });

        buttons.render(containerRef.current);
      })
      .catch((error) => setLoadError(error.message));

    return () => {
      cancelled = true;
      if (buttons && buttons.close) buttons.close().catch(() => {});
    };
  }, [onError]);

  if (loadError) return <p className="text-[14px]">{loadError}</p>;

  return <div ref={containerRef} className="relative z-0" />;
}

export function CartPage() {
  const cart = useCart();
  const priced = priceCart(cart.items, cart.region);
  const [checkoutError, setCheckoutError] = useState("");
  const isEmpty = cart.items.length === 0;

  return (
    <PageShell>
      <section className="mb-14 grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="text-[15px] font-bold leading-snug lowercase">
          <p>cart</p>
        </div>

        <div className="md:col-span-2">
          {isEmpty ? (
            <div className="text-[18px] leading-snug">
              <p>Your cart is empty.</p>
              <a href="/shop" className={`${buttonClass} mt-6`}>
                shop
              </a>
            </div>
          ) : (
            <>
              <div className="border-t-2 border-black">
                {priced.lines.map((line) => (
                  <div
                    key={line.variant.id}
                    className="grid grid-cols-[72px_1fr] gap-4 border-b border-black/40 py-4 text-[15px] leading-snug sm:grid-cols-[72px_1fr_auto]"
                  >
                    <a href={`/shop/${line.product.slug}`}>
                      <img
                        src={line.product.image}
                        alt=""
                        className="aspect-square w-[72px] object-cover"
                      />
                    </a>

                    <div>
                      <p className="font-bold">
                        {line.product.artist}: {line.product.title}
                      </p>
                      <p>{line.variant.label}</p>
                      <p className="tabular-nums">{formatMoney(line.unit)}</p>
                    </div>

                    <div className="col-start-2 flex items-center gap-3 sm:col-start-auto">
                      <label className="sr-only" htmlFor={`qty-${line.variant.id}`}>
                        Quantity
                      </label>
                      <input
                        id={`qty-${line.variant.id}`}
                        type="number"
                        min="1"
                        max={maxQuantityPerItem}
                        value={line.qty}
                        onChange={(event) =>
                          setQuantity(line.variant.id, Number(event.target.value))
                        }
                        className="w-16 border-2 border-black bg-transparent px-2 py-1 text-[14px] tabular-nums outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => removeFromCart(line.variant.id)}
                        className="text-[13px] lowercase underline underline-offset-4"
                      >
                        remove
                      </button>
                      <span className="ml-auto w-20 text-right tabular-nums">
                        {formatMoney(line.total)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
                <div className="text-[15px] leading-snug">
                  <label htmlFor="region" className="mb-2 block font-bold lowercase">
                    ship to
                  </label>
                  <select
                    id="region"
                    value={cart.region}
                    onChange={(event) => {
                      setRegion(event.target.value);
                      setCheckoutError("");
                    }}
                    className="w-full border-2 border-black bg-transparent px-2 py-2 text-[14px] outline-none"
                  >
                    {shippingRegions.map((region) => (
                      <option key={region.id} value={region.id}>
                        {region.label}
                      </option>
                    ))}
                  </select>
                  <p className="mt-2 text-[13px] opacity-70">
                    Flat rate per order. Your PayPal shipping address must be
                    in this region.
                  </p>
                </div>

                <div className="text-[15px] leading-snug">
                  <p className="flex justify-between">
                    <span>subtotal</span>
                    <span className="tabular-nums">{formatMoney(priced.subtotal)}</span>
                  </p>
                  <p className="flex justify-between">
                    <span>shipping</span>
                    <span className="tabular-nums">
                      {priced.region && Number.isInteger(priced.region.rate)
                        ? formatMoney(priced.shipping)
                        : "tba"}
                    </span>
                  </p>
                  <p className="mt-2 flex justify-between border-t-2 border-black pt-2 font-bold">
                    <span>total</span>
                    <span className="tabular-nums">{formatMoney(priced.total)}</span>
                  </p>
                </div>
              </div>

              <div className="mt-8 max-w-md">
                {!priced.ok ? (
                  <div className="text-[14px] leading-snug">
                    {priced.errors.map((error) => (
                      <p key={error}>{error}</p>
                    ))}
                  </div>
                ) : !paypalClientId ? (
                  <p className="text-[14px] leading-snug">
                    Checkout is not open yet. Email{" "}
                    <a
                      href={`mailto:${contactEmail}`}
                      className="underline underline-offset-4"
                    >
                      {contactEmail}
                    </a>{" "}
                    to order.
                  </p>
                ) : (
                  <PayPalCheckout cart={cart} onError={setCheckoutError} />
                )}

                {checkoutError && (
                  <p className="mt-4 border-2 border-black p-3 text-[14px] leading-snug">
                    {checkoutError}
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      </section>
    </PageShell>
  );
}

export function ThanksPage() {
  const params = new URLSearchParams(window.location.search);
  const order = params.get("order");
  const name = params.get("name");

  return (
    <PageShell>
      <section className="mb-14 grid grid-cols-1 gap-8 md:grid-cols-3">
        <div className="text-[15px] font-bold leading-snug lowercase">
          <p>thank you</p>
        </div>

        <div className="text-[18px] leading-snug md:col-span-2">
          <p>
            Thank you{name ? `, ${name}` : ""}. Your order is in, and PayPal will
            email you a receipt.
          </p>
          {order && (
            <p className="mt-3 text-[15px]">
              Order reference: <span className="tabular-nums">{order}</span>
            </p>
          )}
          <p className="mt-5 text-[15px]">
            Questions about your order:{" "}
            <a
              href={`mailto:${contactEmail}`}
              className="underline underline-offset-4"
            >
              {contactEmail}
            </a>
          </p>
          <a href="/shop" className={`${buttonClass} mt-6`}>
            back to shop
          </a>
        </div>
      </section>
    </PageShell>
  );
}

export function findProduct(slug) {
  return products.find((product) => product.slug === slug) || null;
}
