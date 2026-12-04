import { useSyncExternalStore } from "react";
import { findVariant, maxQuantityPerItem, shippingRegions } from "./catalog.js";

// The cart lives in the visitor's browser (localStorage), so it
// survives page loads.
const STORAGE_KEY = "peaceland-cart";
const listeners = new Set();

function load() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (parsed && Array.isArray(parsed.items)) {
      return {
        items: parsed.items.filter(
          (item) => findVariant(item.variantId) && Number.isInteger(item.qty),
        ),
        region: parsed.region || shippingRegions[0].id,
      };
    }
  } catch {
    // ignore broken storage
  }
  return { items: [], region: shippingRegions[0].id };
}

let state = typeof window === "undefined" ? { items: [], region: "" } : load();

function save(next) {
  state = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // storage full or disabled; the cart still works for this page
  }
  listeners.forEach((listener) => listener());
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key === STORAGE_KEY) {
      state = load();
      listeners.forEach((listener) => listener());
    }
  });
}

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useCart() {
  return useSyncExternalStore(subscribe, () => state);
}

export function cartCount(cart) {
  return cart.items.reduce((sum, item) => sum + item.qty, 0);
}

function clampQty(qty) {
  return Math.max(1, Math.min(maxQuantityPerItem, Math.floor(qty) || 1));
}

export function addToCart(variantId, qty = 1) {
  const existing = state.items.find((item) => item.variantId === variantId);
  const items = existing
    ? state.items.map((item) =>
        item.variantId === variantId
          ? { ...item, qty: clampQty(item.qty + qty) }
          : item,
      )
    : [...state.items, { variantId, qty: clampQty(qty) }];
  save({ ...state, items });
}

export function setQuantity(variantId, qty) {
  save({
    ...state,
    items: state.items.map((item) =>
      item.variantId === variantId ? { ...item, qty: clampQty(qty) } : item,
    ),
  });
}

export function removeFromCart(variantId) {
  save({
    ...state,
    items: state.items.filter((item) => item.variantId !== variantId),
  });
}

export function setRegion(region) {
  save({ ...state, region });
}

export function clearCart() {
  save({ ...state, items: [] });
}
