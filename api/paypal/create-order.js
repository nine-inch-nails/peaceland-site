import { currency, priceCart } from "../../src/shop/catalog.js";
import { HttpError, money, paypalRequest, sendError } from "../_lib/paypal.js";

// POST { items: [{ variantId, qty }], region }
// Prices the cart from the catalog (never trusting prices from the
// browser) and creates a PayPal order. Returns { id }.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  try {
    const { items, region } = req.body || {};
    const cart = priceCart(items, region);

    if (!cart.ok) throw new HttpError(400, cart.errors.join(" "));

    const order = await paypalRequest("/v2/checkout/orders", {
      method: "POST",
      body: {
        intent: "CAPTURE",
        purchase_units: [
          {
            description: "PeaceLand Records",
            custom_id: cart.region.id,
            amount: {
              ...money(cart.total, currency),
              breakdown: {
                item_total: money(cart.subtotal, currency),
                shipping: money(cart.shipping, currency),
              },
            },
            items: cart.lines.map((line) => ({
              name: line.name.slice(0, 127),
              sku: line.variant.id,
              quantity: String(line.qty),
              unit_amount: money(line.unit, currency),
              category: "PHYSICAL_GOODS",
            })),
          },
        ],
        application_context: {
          brand_name: "PeaceLand Records",
          shipping_preference: "GET_FROM_FILE",
          user_action: "PAY_NOW",
        },
      },
    });

    res.status(200).json({ id: order.id });
  } catch (error) {
    sendError(res, error);
  }
}
