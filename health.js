function setCors(req, res) {
  const origin = req.headers?.origin;
  const allowed = process.env.ASCEND_ALLOWED_ORIGIN;
  if (allowed && origin && origin !== allowed) return false;
  if (allowed) res.setHeader('Access-Control-Allow-Origin', allowed);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  return true;
}

module.exports = function handler(req, res) {
  if (!setCors(req, res)) return res.status(403).json({ error: 'This origin is not allowed.' });
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET, OPTIONS');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  return res.status(200).json({
    app: 'ASCEND',
    version: '3.10',
    aiEnabled: Boolean(process.env.OPENAI_API_KEY),
    productResearch: Boolean(process.env.OPENAI_API_KEY),
    mode: process.env.OPENAI_API_KEY ? 'live' : 'guide'
  });
};
