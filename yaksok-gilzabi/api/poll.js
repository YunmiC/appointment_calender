const crypto = require('crypto');
const redis = require('../lib/redis');
const D = /^\d{4}-\d{2}-\d{2}$/;
const TTL = 60 * 60 * 24 * 180; // 약속은 180일 뒤 자동 삭제

module.exports = async (req, res) => {
  try {
    if (req.method === 'GET') {
      const id = String(req.query.id || '');
      if (!/^[a-z0-9]{6,12}$/.test(id)) return res.status(400).json({ error: 'bad id' });
      const raw = await redis('GET', 'poll:' + id);
      if (!raw) return res.status(404).json({ error: 'not found' });
      const flat = (await redis('HGETALL', 'votes:' + id)) || [];
      const votes = {};
      for (let i = 0; i < flat.length; i += 2) votes[flat[i]] = JSON.parse(flat[i + 1]);
      res.setHeader('Cache-Control', 'no-store');
      return res.json({ poll: JSON.parse(raw), votes });
    }
    if (req.method === 'POST') {
      const b = req.body || {};
      const title = String(b.title || '').trim().slice(0, 30);
      const days = Number(b.days);
      const okDates = D.test(b.start) && D.test(b.end) && b.end >= b.start &&
        (new Date(b.end) - new Date(b.start)) / 864e5 <= 400;
      if (!title || !okDates || !(days >= 1 && days <= 5)) return res.status(400).json({ error: 'bad input' });
      const id = crypto.randomBytes(5).toString('hex');
      const poll = { title, start: b.start, end: b.end, days, weekend: !!b.weekend };
      await redis('SET', 'poll:' + id, JSON.stringify(poll), 'EX', TTL);
      return res.status(201).json({ id });
    }
    res.status(405).end();
  } catch (e) {
    res.status(500).json({ error: 'server error' });
  }
};
