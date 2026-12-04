import { findRegion, regionForCountry } from "../../src/shop/catalog.js";
import { HttpError, paypalRequest, sendError } from "../_lib/paypal.js";

// POST { orderID }
// Checks the buyer's shipping address matches the shipping region the
// order was priced for, then captures the payment.
export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  try {
    const { orderID } = req.body || {};

    if (typeof orderID !== "string" || !/^[A-Z0-9]+$/i.test(orderID)) {
      throw new HttpError(400, "Missing order.");
    }

    const order = await paypalRequest(`/v2/checkout/orders/${orderID}`);
    const unit = (order.purchase_units || [])[0] || {};
    const pricedRegion = findRegion(unit.custom_id);
    const country = unit.shipping?.address?.country_code;
    const addressRegion = regionForCountry(country);

    if (!pricedRegion || !country || addressRegion?.id !== pricedRegion.id) {
      const error = new HttpError(
        400,
        addressRegion
          ? `Your shipping address is in ${addressRegion.label}, but shipping was charged for ${pricedRegion ? pricedRegion.label : "a different region"}. Choose the right region in your cart and check out again. You have not been charged.`
          : `Sorry, we can't ship to that address yet. Email us and we'll sort out shipping. You have not been charged.`,
      );
      error.code = "SHIPPING_REGION_MISMATCH";
      throw error;
    }

    const captured = await paypalRequest(
      `/v2/checkout/orders/${orderID}/capture`,
      { method: "POST", body: {} },
    );

    const capture =
      captured.purchase_units?.[0]?.payments?.captures?.[0] || {};

    if (captured.status !== "COMPLETED") {
      throw new HttpError(402, "The payment did not go through.");
    }

    res.status(200).json({
      id: captured.id,
      status: captured.status,
      captureId: capture.id,
      name: captured.payer?.name?.given_name || "",
    });
  } catch (error) {
    sendError(res, error);
  }
}
