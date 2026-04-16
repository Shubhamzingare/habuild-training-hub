export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const sheetUrl = process.env.GOOGLE_SHEET_URL;

  // ── POST: save a result ──────────────────────────────────────
  if (req.method === 'POST') {
    const result = req.body;
    if (!result || !result.name) {
      return res.status(400).json({ error: 'Missing result data' });
    }

    if (!sheetUrl) {
      // No sheet configured — return ok but note it's not persisted cross-device
      return res.status(200).json({ ok: true, note: 'no_sheet' });
    }

    try {
      const response = await fetch(sheetUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'saveResult', ...result })
      });
      const text = await response.text();
      return res.status(200).json({ ok: true, sheet: true });
    } catch (e) {
      return res.status(500).json({ error: e.message });
    }
  }

  // ── GET: fetch all results ───────────────────────────────────
  if (req.method === 'GET') {
    if (!sheetUrl) {
      return res.status(200).json({ results: [], note: 'no_sheet' });
    }

    try {
      const response = await fetch(sheetUrl + '?action=getPerformance');
      const data = await response.json();
      const results = Array.isArray(data) ? data : [];
      return res.status(200).json({ results });
    } catch (e) {
      return res.status(500).json({ error: e.message, results: [] });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
