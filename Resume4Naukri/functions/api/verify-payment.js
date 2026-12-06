const PRICES = { basic: 100, premium: 4900 };

export async function onRequestPost({ request, env }) {
  if (!env.RAZORPAY_KEY_ID || !env.RAZORPAY_KEY_SECRET) {
    return json({ error: "Payment service is not configured." }, 503);
  }

  let body;
  try { body = await request.json(); } catch { return json({ error: "Invalid request." }, 400); }
  const { orderId, paymentId, signature, plan } = body;
  if (!PRICES[plan] || !orderId || !paymentId || !signature) {
    return json({ error: "Missing payment details." }, 400);
  }

  const expectedSignature = await hmacHex(env.RAZORPAY_KEY_SECRET, `${orderId}|${paymentId}`);
  if (!constantTimeEqual(expectedSignature, signature)) {
    return json({ error: "Payment signature could not be verified." }, 400);
  }

  const credentials = btoa(`${env.RAZORPAY_KEY_ID}:${env.RAZORPAY_KEY_SECRET}`);
  const response = await fetch(`https://api.razorpay.com/v1/payments/${encodeURIComponent(paymentId)}`, {
    headers: { Authorization: `Basic ${credentials}` }
  });
  if (!response.ok) return json({ error: "Could not confirm payment status." }, 502);

  const payment = await response.json();
  if (payment.order_id !== orderId || payment.amount !== PRICES[plan] || payment.currency !== "INR" || payment.status !== "captured") {
    return json({ error: "Payment is not captured for this order." }, 402);
  }
  return json({ verified: true, plan });
}

async function hmacHex(secret, message) {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(message));
  return [...new Uint8Array(signature)].map(byte => byte.toString(16).padStart(2, "0")).join("");
}

function constantTimeEqual(left, right) {
  if (left.length !== right.length) return false;
  let mismatch = 0;
  for (let index = 0; index < left.length; index++) mismatch |= left.charCodeAt(index) ^ right.charCodeAt(index);
  return mismatch === 0;
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
}
