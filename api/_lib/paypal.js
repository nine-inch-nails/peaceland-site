// Server-only PayPal helpers. Files in /api starting with "_" are not
// exposed as endpoints by Vercel.
//
// Required Vercel environment variables:
//   PAYPAL_CLIENT_ID      – from the PayPal developer dashboard
//   PAYPAL_CLIENT_SECRET  – from the PayPal developer dashboard (keep secret)
//   PAYPAL_ENV            – "live" for real payments, anything else = sandbox

export function paypalBase() {
  return process.env.PAYPAL_ENV === "live"
    ? "https://api-m.paypal.com"
    : "https://api-m.sandbox.paypal.com";
}

async function getAccessToken() {
  const id = process.env.PAYPAL_CLIENT_ID;
  const secret = process.env.PAYPAL_CLIENT_SECRET;

  if (!id || !secret) {
    throw new HttpError(500, "PayPal is not configured on the server.");
  }

  const response = await fetch(`${paypalBase()}/v1/oauth2/token`, {
    method: "POST",
    headers: {
      Authorization: `Basic ${Buffer.from(`${id}:${secret}`).toString("base64")}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: "grant_type=client_credentials",
  });

  if (!response.ok) {
    throw new HttpError(502, "Could not authenticate with PayPal.");
  }

  const data = await response.json();
  return data.access_token;
}

export async function paypalRequest(path, { method = "GET", body } = {}) {
  const token = await getAccessToken();

  const response = await fetch(`${paypalBase()}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    console.error("PayPal error", response.status, JSON.stringify(data));
    const error = new HttpError(
      502,
      "PayPal could not process the request.",
      data,
    );
    // e.g. "INSTRUMENT_DECLINED": the browser can ask the buyer to pick
    // another card/funding source.
    error.code = data?.details?.[0]?.issue;
    throw error;
  }

  return data;
}

export class HttpError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

export function money(cents, currency) {
  return { currency_code: currency, value: (cents / 100).toFixed(2) };
}

export function sendError(res, error) {
  const status = error instanceof HttpError ? error.status : 500;
  if (!(error instanceof HttpError)) console.error(error);
  res.status(status).json({
    error: error instanceof HttpError ? error.message : "Something went wrong.",
    ...(error && error.code ? { code: error.code } : {}),
  });
}
