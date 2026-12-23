const { sql, body } = require('./_lib');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    const { no, email } = body(req);
    const r = await sql`SELECT o.number, o.status, o.total, o.given_name, o.created_at,
      coalesce(json_agg(json_build_object('i', i.product_id, 'size', i.size, 'color', i.color, 'qty', i.qty, 'price', i.price)) FILTER (WHERE i.id IS NOT NULL), '[]') AS items
      FROM orders o LEFT JOIN order_items i ON i.order_id = o.id
      WHERE o.number = ${String(no || '').trim().toUpperCase()} AND lower(o.email) = ${String(email || '').trim().toLowerCase()}
      GROUP BY o.id`;
    r.length ? res.json(r[0]) : res.status(404).json({ error: 'not found' });
  } catch (e) { console.error(e); res.status(500).json({ error: 'Tracking is unavailable right now.' }); }
};
