import { onRequestPost as createOrder } from "./functions/api/create-order.js";
import { onRequestPost as verifyPayment } from "./functions/api/verify-payment.js";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const routes = {
      "/api/create-order": createOrder,
      "/api/verify-payment": verifyPayment
    };

    if (url.pathname.startsWith("/api/")) {
      const handler = routes[url.pathname];
      if (!handler) return json({ error: "API route not found." }, 404);
      if (request.method !== "POST") {
        return json({ error: "POST is required for this endpoint." }, 405, { Allow: "POST" });
      }

      try {
        return await handler({ request, env });
      } catch {
        return json({ error: "Payment service error. Check Worker secrets and try again." }, 500);
      }
    }

    return env.ASSETS.fetch(request);
  }
};

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...extraHeaders }
  });
}
