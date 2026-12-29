const TOPIC_URL = "https://ntfy.sh/cafe-orders-0e84c694bd2bca4e";

export default async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed", { status: 405 });
  const text = await req.text();
  if (text.length > 3500) return new Response("Order too large", { status: 413 });
  let order;
  try { order = JSON.parse(text); } catch { return new Response("Bad order", { status: 400 }); }
  const { table, items } = order || {};
  if (!table || !Array.isArray(items) || !items.length) return new Response("Bad order", { status: 400 });

  const res = await fetch(TOPIC_URL, { method: "POST", body: JSON.stringify({ table, items }) });
  return new Response(res.ok ? "OK" : "ntfy error " + res.status, { status: res.ok ? 200 : res.status });
};

export const config = { path: "/api/order" };
