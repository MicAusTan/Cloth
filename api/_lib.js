const { neon } = require('@neondatabase/serverless');
const crypto = require('crypto');
const sql = neon(process.env.DATABASE_URL);
const PRICES = [27,67,57,47,47,37,37,37,37,37,67,77,57,67];
const SIZES = ['S','M','L','XL'];
const sign = v => crypto.createHmac('sha256', process.env.SESSION_SECRET || 'dev').update(v).digest('hex');
const makeToken = () => { const exp = Date.now() + 12 * 3600e3; return exp + '.' + sign(String(exp)); };
const isStaff = req => {
  const m = /(?:^|; )staff=([^;]+)/.exec(req.headers.cookie || ''); if (!m) return false;
  const [exp, sig] = m[1].split('.');
  return Number(exp) > Date.now() && sig && sig.length === sign(exp).length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(sign(exp)));
};
const body = req => (typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {});
module.exports = { sql, PRICES, SIZES, makeToken, isStaff, body, crypto };
