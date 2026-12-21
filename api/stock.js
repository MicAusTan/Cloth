const { sql } = require('./_lib');
module.exports = async (req, res) => {
  const rows = await sql`SELECT product_id, size, qty FROM stock WHERE qty <= 3`;
  res.setHeader('Cache-Control', 'no-store');
  res.json({ out: rows.filter(r => r.qty === 0).map(r => r.product_id + r.size), low: Object.fromEntries(rows.filter(r => r.qty > 0).map(r => [r.product_id + r.size, r.qty])) });
};
