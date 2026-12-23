const { sql, PRICES, SIZES, isStaff, body, catalog } = require('./_lib');
// staff only: add, edit, remove (hide) and restore products
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (!isStaff(req)) return res.status(401).json({ error: 'Sign in' });
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const bad = error => res.status(400).json({ error });
  try {
    const b = body(req), rows = await catalog();
    const next = Math.max(PRICES.length - 1, ...rows.map(r => r.id)) + 1;
    const id = b.id === null || b.id === undefined ? next : Number(b.id);
    if (!Number.isInteger(id) || id < 0 || id > next) return bad('No such product.');
    const old = rows.find(r => r.id === id);
    if (typeof b.removed === 'boolean') {
      if (id === next) return bad('No such product.');
      const gone = new Set(rows.filter(r => r.removed).map(r => r.id));
      if (b.removed && next - gone.size <= 4) return bad('Keep at least four products in the shop.');
      await sql`INSERT INTO products (id, data, removed) VALUES (${id}, '{}'::jsonb, ${b.removed}) ON CONFLICT (id) DO UPDATE SET removed = ${b.removed}`;
      return res.json({ ok: true });
    }
    const n = String(b.name || '').trim(), k = String(b.print || '').trim(), p = Number(b.price), c = Array.isArray(b.colors) ? b.colors.map(String) : [];
    if (n.length < 2 || n.length > 40 || /[<>"'&`\\]/.test(n)) return bad('Names are 2 to 40 characters, without quotes, & or < >. Use ’ for an apostrophe.');
    if (/[<>"'&`\\]/.test(k) || [...k].length > 2) return bad('The print is up to 2 characters.');
    if (!Number.isInteger(p) || p < 1 || p > 999) return bad('Price is a whole number from 1 to 999.');
    if (!['tee', 'long', 'crew', 'hoodie', 'pants', 'shorts'].includes(b.type)) return bad('Pick a shape.');
    if (!c.length || c.length > 3 || !c.every(x => /^#[0-9a-f]{6}$/i.test(x))) return bad('Pick a colour.');
    let photo = (old && old.photo) || null;
    if (b.photo === '') photo = null;
    else if (b.photo) {
      if (!/^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(b.photo) || b.photo.length > 400000) return bad('That photo is too large or not an image.');
      photo = b.photo;
    }
    const data = JSON.stringify({ n, t: b.type, p, c, k });
    await sql`INSERT INTO products (id, data, photo) VALUES (${id}, ${data}::jsonb, ${photo}) ON CONFLICT (id) DO UPDATE SET data = ${data}::jsonb, photo = ${photo}`;
    if (id === next) for (const s of SIZES) await sql`INSERT INTO stock (product_id, size, qty) SELECT ${id}::int, ${s}::text, 10 WHERE NOT EXISTS (SELECT 1 FROM stock WHERE product_id = ${id}::int AND size = ${s}::text)`;
    res.json({ ok: true, id });
  } catch (e) { console.error(e); res.status(500).json({ error: 'Couldn’t save that. Try again.' }); }
};
