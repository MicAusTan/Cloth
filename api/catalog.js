const { catalog } = require('./_lib');
// GET /api/catalog      -> a script holding the staff edits, loaded before app.js
// GET /api/catalog?img= -> one uploaded product photo
module.exports = async (req, res) => {
  const img = new URL(req.url, 'http://x').searchParams.get('img');
  try {
    const rows = await catalog();
    if (img !== null) {
      const m = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec((rows.find(r => r.id === Number(img)) || {}).photo || '');
      if (!m) { res.statusCode = 404; return res.end(); }
      res.setHeader('Content-Type', m[1]); res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      return res.end(Buffer.from(m[2], 'base64'));
    }
    res.setHeader('Content-Type', 'text/javascript; charset=utf-8'); res.setHeader('Cache-Control', 'no-store');
    res.end('window.CATALOG=' + JSON.stringify(rows.map(r => ({ id: r.id, data: r.data, removed: r.removed, photo: r.photo ? r.photo.length : 0 }))));
  } catch (e) { console.error(e); res.statusCode = 200; res.setHeader('Content-Type', 'text/javascript'); res.end('window.CATALOG=[]'); }
};
