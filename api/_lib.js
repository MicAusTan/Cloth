const { neon } = require('@neondatabase/serverless');
const crypto = require('crypto');
// connect on first use, so a missing setting gives a readable error instead of crashing the function
let db;
const conn = () => { if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is not set in the Vercel project settings'); return db || (db = neon(process.env.DATABASE_URL)); };
const sql = (...a) => conn()(...a);
sql.transaction = q => conn().transaction(q);
const PRICES = [27,67,57,47,47,37,37,37,37,37,67,77,57,67];
const SIZES = ['S','M','L','XL'];
const sign = v => { if (!process.env.SESSION_SECRET) throw new Error('SESSION_SECRET is not set'); return crypto.createHmac('sha256', process.env.SESSION_SECRET).update(v).digest('hex'); };
const makeToken = () => { const exp = Date.now() + 12 * 3600e3; return exp + '.' + sign(String(exp)); };
const isStaff = req => {
  const m = /(?:^|; )staff=([^;]+)/.exec(req.headers.cookie || ''); if (!m) return false;
  const [exp, sig] = m[1].split('.');
  return Number(exp) > Date.now() && sig && sig.length === sign(exp).length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(sign(exp)));
};
const body = req => (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {});
module.exports = { sql, PRICES, SIZES, makeToken, isStaff, body, crypto };
