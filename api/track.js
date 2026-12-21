const { sql, body } = require('./_lib');
module.exports = async (req, res) => {
  const { no, email } = body(req);
  const r = await sql`SELECT number, status FROM orders WHERE number = ${String(no || '').trim().toUpperCase()} AND lower(email) = ${String(email || '').trim().toLowerCase()}`;
  r.length ? res.json(r[0]) : res.status(404).json({ error: 'not found' });
};
