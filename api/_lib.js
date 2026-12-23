const { neon } = require('@neondatabase/serverless');
const crypto = require('crypto');
// connect on first use, so a missing setting gives a readable error instead of crashing the function
let db;
const conn = () => { if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set in the Vercel project settings'); return db || (db = neon(process.env.DATABASE_URL)); };
const sql = (...a) => conn()(...a);
sql.transaction = q => conn().transaction(q);
const PRICES = [27,67,57,47,47,37,37,37,37,37,67,77,57,67,47,47,57,57,37,37,67,37,37,57,47,77,57,67,67];
const SIZES = ['S','M','L','XL'];
const sign = v => { if (!process.env.SESSION_SECRET) throw new Error('SESSION_SECRET is not set'); return crypto.createHmac('sha256', process.env.SESSION_SECRET).update(v).digest('hex'); };
const makeToken = () => { const exp = Date.now() + 12 * 3600e3; return exp + '.' + sign(String(exp)); };
const isStaff = req => {
  const m = /(?:^|; )staff=([^;]+)/.exec(req.headers.cookie || ''); if (!m) return false;
  const [exp, sig] = m[1].split('.');
  return Number(exp) > Date.now() && sig && sig.length === sign(exp).length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(sign(exp)));
};
const body = req => (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {});
// give any product without stock rows the usual 10 per size (once per server start)
let seeded;
const ensureStock = () => seeded || (seeded = (async () => { await sql`INSERT INTO stock (product_id, size, qty) SELECT p, s, 10 FROM generate_series(0, ${PRICES.length - 1}::int) p, unnest(ARRAY['S','M','L','XL']) s WHERE NOT EXISTS (SELECT 1 FROM stock x WHERE x.product_id = p AND x.size = s)`; })().catch(e => { seeded = null; throw e; }));
// staff edits layered over the built-in products
let made;
const catalog = async () => {
  await (made || (made = (async () => { await sql`CREATE TABLE IF NOT EXISTS products (id int PRIMARY KEY, data jsonb NOT NULL, removed boolean NOT NULL DEFAULT false, photo text)`; })().catch(e => { made = null; throw e; })));
  return sql`SELECT id, data, removed, photo FROM products ORDER BY id`;
};
module.exports = { catalog, ensureStock, sql, PRICES, SIZES, makeToken, isStaff, body, crypto };
