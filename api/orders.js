const { catalog, ensureStock, sql, PRICES, SIZES, body, crypto } = require('./_lib');
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  try {
    const b = body(req), clean = s => String(s || '').trim();
    const family = clean(b.family), given = clean(b.given), email = clean(b.email), address = clean(b.address);
    if (!family || !given || !address || family.length > 60 || given.length > 60 || address.length > 200) return res.status(400).json({ error: 'Please fill in every field.' });
    if (!/^\S+@\S+\.\S+$/.test(email) || email.length > 120) return res.status(400).json({ error: 'Check that email address.' });
    const edits = new Map((await catalog()).map(r => [r.id, r]));
    const priceOf = i => (edits.get(i) && edits.get(i).data.p) || PRICES[i];
    const merged = new Map();
    for (const it of Array.isArray(b.items) ? b.items.slice(0, 30) : []) {
      const i = Number(it.i), qty = Number(it.qty), size = String(it.size), color = String(it.color);
      if (!Number.isInteger(i) || i < 0 || !priceOf(i) || (edits.get(i) || {}).removed || !Number.isInteger(qty) || qty < 1 || qty > 10 || !SIZES.includes(size) || !/^#[0-9a-f]{6}$/i.test(color)) return res.status(400).json({ error: 'Something in your cart is invalid.' });
      const k = i + size + color; merged.has(k) ? merged.get(k).qty += qty : merged.set(k, { i, size, color, qty });
    }
    const items = [...merged.values()];
    if (!items.length) return res.status(400).json({ error: 'Your cart is empty.' });
    const subtotal = items.reduce((s, x) => s + priceOf(x.i) * x.qty, 0), shipping = subtotal >= 107 ? 0 : 7;
    const ALPHA = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
    const number = 'MPK-' + Array.from({ length: 7 }, () => ALPHA[crypto.randomInt(ALPHA.length)]).join('');
    const perSize = new Map(); for (const x of items) perSize.set(x.i + x.size, [x.i, x.size, (perSize.get(x.i + x.size) || [0, 0, 0])[2] + x.qty]);
    for (const [, , q] of perSize.values()) if (q > 10) return res.status(400).json({ error: 'You can order up to 10 of one size at a time.' });
    await ensureStock();
    await sql.transaction([
      ...[...perSize.values()].map(([i, s, q]) => sql`UPDATE stock SET qty = qty - ${q} WHERE product_id = ${i} AND size = ${s}`),
      sql`INSERT INTO orders (number, family_name, given_name, email, address, subtotal, shipping, total) VALUES (${number}, ${family}, ${given}, ${email}, ${address}, ${subtotal}, ${shipping}, ${subtotal + shipping})`,
      ...items.map(x => sql`INSERT INTO order_items (order_id, product_id, size, color, qty, price) SELECT id, ${x.i}, ${x.size}, ${x.color}, ${x.qty}, ${priceOf(x.i)} FROM orders WHERE number = ${number}`)
    ]);
    res.json({ number });
  } catch (e) {
    if (e.code === '23514') return res.status(409).json({ error: 'Something in your cart just sold out. Refresh and pick another size.' });
    console.error(e); res.status(500).json({ error: 'Something went wrong. Try again.' });
  }
};
