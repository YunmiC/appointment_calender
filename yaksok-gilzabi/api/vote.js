const redis = require('../lib/redis');
const D = /^\d{4}-\d{2}-\d{2}$/;
const TTL = 60 * 60 * 24 * 180;
const MAX_VOTERS = 100;

module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).end();
  try {
    const b = req.body || {};
    const id = String(b.id || ''), voter = String(b.voter || '');
    const name = String(b.name || '').trim().slice(0, 12);
    if (!/^[a-z0-9]{6,12}$/.test(id) || !/^[A-Za-z0-9]{8,40}$/.test(voter) || !name)
      return res.status(400).json({ error: 'bad input' });
    const raw = await redis('GET', 'poll:' + id);
    if (!raw) return res.status(404).json({ error: 'not found' });
    const p = JSON.parse(raw);
    const dates = (Array.isArray(b.dates) ? b.dates : [])
      .filter(d => D.test(d) && d >= p.start && d <= p.end).slice(0, 200);
    const key = 'votes:' + id;
    const exists = await redis('HEXISTS', key, voter);
    if (!exists && (await redis('HLEN', key)) >= MAX_VOTERS) return res.status(429).json({ error: 'full' });
    await redis('HSET', key, voter, JSON.stringify({ name, dates }));
    await redis('EXPIRE', key, TTL);
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ error: 'server error' });
  }
};
