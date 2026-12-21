const { sql, SIZES, makeToken, isStaff, body, crypto } = require('./_lib');
const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'POST') {
    const pw = process.env.STAFF_PASSWORD;
    if (!pw || !same(body(req).password, pw)) return res.status(401).json({ error: 'Wrong password' });
    res.setHeader('Set-Cookie', `staff=${makeToken()}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=43200`);
    return res.json({ ok: true });
  }
  if (!isStaff(req)) return res.status(401).json({ error: 'Sign in' });
  if (req.method === 'DELETE') { res.setHeader('Set-Cookie', 'staff=; HttpOnly; Secure; Path=/; Max-Age=0'); return res.json({ ok: true }); }
  if (req.method === 'PUT') {
    const b = body(req);
    if (b.number && [0,1,2,3].includes(Number(b.status))) await sql`UPDATE orders SET status = ${Number(b.status)} WHERE number = ${String(b.number)}`;
    if (b.restock && SIZES.includes(b.restock.size)) await sql`UPDATE stock SET qty = greatest(0, qty + ${Math.max(-50, Math.min(50, Number(b.restock.delta) || 5))}) WHERE product_id = ${Number(b.restock.i)} AND size = ${b.restock.size}`;
    if (b.remove) await sql`DELETE FROM orders WHERE number = ${String(b.remove)}`;
    return res.json({ ok: true });
  }
  const orders = await sql`SELECT o.number, o.family_name, o.given_name, o.email, o.address, o.total, o.status, o.created_at,
    coalesce(json_agg(json_build_object('i', i.product_id, 'size', i.size, 'qty', i.qty)) FILTER (WHERE i.id IS NOT NULL), '[]') AS items
    FROM orders o LEFT JOIN order_items i ON i.order_id = o.id GROUP BY o.id ORDER BY o.created_at DESC LIMIT 100`;
  const stock = await sql`SELECT product_id AS i, size, qty FROM stock ORDER BY product_id`;
  res.json({ orders, stock });
};
