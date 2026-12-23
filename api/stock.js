const { sql, ensureStock } = require('./_lib');
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  try {
    await ensureStock();
    // only rows below the per-order limit matter; everything else is treated as "plenty"
    const rows = await sql`SELECT product_id, size, qty FROM stock WHERE qty < 10`;
    res.json({
      out: rows.filter(r => r.qty === 0).map(r => r.product_id + r.size),
      low: Object.fromEntries(rows.filter(r => r.qty > 0 && r.qty <= 3).map(r => [r.product_id + r.size, r.qty])),
      cap: Object.fromEntries(rows.map(r => [r.product_id + r.size, r.qty]))
    });
  } catch (e) { console.error(e); res.status(500).json({ error: 'Stock is unavailable right now.' }); }
};
