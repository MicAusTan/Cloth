const { sql, SIZES, makeToken, isStaff, body, crypto, ensureStock } = require('./_lib');
const same = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };
const ipOf = req => String(req.headers['x-forwarded-for'] || (req.socket && req.socket.remoteAddress) || 'unknown').split(',')[0].trim();
const COOKIE = 'HttpOnly; Secure; SameSite=Strict; Path=/api';
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'POST') {
    // lock a sign-in source out after 5 wrong passwords in 15 minutes
    const who = ipOf(req);
    const [{ n }] = await sql`SELECT count(*)::int AS n FROM staff_attempts WHERE ip = ${who} AND at > now() - interval '15 minutes'`;
    if (n >= 5) return res.status(429).json({ error: 'Too many attempts. Try again in 15 minutes.' });
    const pw = process.env.STAFF_PASSWORD;
    if (!pw || !same(body(req).password, pw)) {
      await sql`INSERT INTO staff_attempts (ip) VALUES (${who})`;
      await sql`DELETE FROM staff_attempts WHERE at < now() - interval '1 day'`;
      return res.status(401).json({ error: 'Wrong password' });
    }
    await sql`DELETE FROM staff_attempts WHERE ip = ${who}`;
    res.setHeader('Set-Cookie', `staff=${makeToken()}; ${COOKIE}; Max-Age=43200`);
    return res.json({ ok: true });
  }
  if (!isStaff(req)) return res.status(401).json({ error: 'Sign in' });
  if (req.method === 'DELETE') { res.setHeader('Set-Cookie', `staff=; ${COOKIE}; Max-Age=0`); return res.json({ ok: true }); }
  if (req.method === 'PUT') {
    const b = body(req);
    if (b.number && [0,1,2,3].includes(Number(b.status))) await sql`UPDATE orders SET status = ${Number(b.status)} WHERE number = ${String(b.number)}`;
    if (b.stock && SIZES.includes(b.stock.size)) {
      const i = Number(b.stock.i);
      if (b.stock.set !== undefined) await sql`UPDATE stock SET qty = ${Math.max(0, Math.min(999, Math.floor(Number(b.stock.set)) || 0))} WHERE product_id = ${i} AND size = ${b.stock.size}`;
      else await sql`UPDATE stock SET qty = greatest(0, qty + ${Math.max(-50, Math.min(50, Number(b.stock.delta) || 1))}) WHERE product_id = ${i} AND size = ${b.stock.size}`;
    }
    if (b.remove) {
      const n = String(b.remove), ops = [];
      // optional: put the order's items back on the shelf before deleting it
      if (b.putBack) ops.push(sql`UPDATE stock s SET qty = s.qty + a.q FROM (SELECT i.product_id, i.size, sum(i.qty)::int AS q FROM order_items i JOIN orders o ON o.id = i.order_id WHERE o.number = ${n} GROUP BY 1, 2) a WHERE s.product_id = a.product_id AND s.size = a.size`);
      ops.push(sql`DELETE FROM orders WHERE number = ${n}`);
      await sql.transaction(ops);
    }
    return res.json({ ok: true });
  }
  const u = new URL(req.url, 'http://x').searchParams, st = u.get('status');
  const per = [10, 25, 50].includes(Number(u.get('per'))) ? Number(u.get('per')) : 10;
  const status = st !== null && st !== '' && [0, 1, 2, 3].includes(Number(st)) ? Number(st) : -1;
  const like = '%' + String(u.get('q') || '').trim().toLowerCase().replace(/[\\%_]/g, '') + '%';
  const exp = u.get('export') === '1', old = u.get('sort') === 'old';
  const [{ n: total }] = await sql`SELECT count(*)::int AS n FROM orders o WHERE (${status}::int = -1 OR o.status = ${status}::int) AND lower(o.number || ' ' || o.given_name || ' ' || o.family_name || ' ' || o.email) LIKE ${like}`;
  const pages = Math.max(1, Math.ceil(total / per)), page = Math.min(Math.max(1, Number(u.get('page')) || 1), pages);
  const orders = await sql`SELECT o.number, o.family_name, o.given_name, o.email, o.address, o.total, o.status, o.created_at,
    coalesce(json_agg(json_build_object('i', i.product_id, 'size', i.size, 'color', i.color, 'qty', i.qty)) FILTER (WHERE i.id IS NOT NULL), '[]') AS items
    FROM orders o LEFT JOIN order_items i ON i.order_id = o.id
    WHERE (${status}::int = -1 OR o.status = ${status}::int) AND lower(o.number || ' ' || o.given_name || ' ' || o.family_name || ' ' || o.email) LIKE ${like}
    GROUP BY o.id ORDER BY (CASE WHEN ${old}::boolean THEN -1 ELSE 1 END) * extract(epoch FROM o.created_at) DESC, (CASE WHEN ${old}::boolean THEN -1 ELSE 1 END) * o.id DESC LIMIT ${exp ? 5000 : per} OFFSET ${exp ? 0 : (page - 1) * per}`;
  if (exp) return res.json({ orders: orders.map(o => ({ ...o, created_at: o.created_at })) });
  const byStatus = await sql`SELECT status, count(*)::int AS n FROM orders GROUP BY status`;
  const counts = { 0: 0, 1: 0, 2: 0, 3: 0 }; byStatus.forEach(r => { counts[r.status] = r.n; });
  counts.all = byStatus.reduce((a, r) => a + r.n, 0);
  const [stats] = await sql`SELECT count(*)::int AS orders, coalesce(sum(total), 0)::int AS sales FROM orders`;
  await ensureStock();
  const stock = await sql`SELECT product_id AS i, size, qty FROM stock ORDER BY product_id`;
  res.json({ orders, total, page, pages, per, counts, stats, stock });
};
