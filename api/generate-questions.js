export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'API key not configured on server. Set ANTHROPIC_API_KEY in Vercel environment variables.' });
  }

  const { content, numQuestions, podName, isWATI } = req.body || {};
  if (!content || !numQuestions) {
    return res.status(400).json({ error: 'Missing required fields: content, numQuestions' });
  }

  const topicLabel = isWATI ? `WATI training topic "${podName}"` : `"${podName}" pod's recent product updates`;
  const questionFocus = isWATI
    ? `These questions will test the support team's knowledge of WATI workflows, SOPs, and procedures for: ${podName}.`
    : `These questions will test the support team's understanding of what has been built and shipped, and how to answer member queries about it.`;

  const prompt = `You are creating a training test for support team members at Habuild, a fitness app company in India.

Based on the following content about the ${topicLabel}, generate exactly ${numQuestions} multiple choice questions. ${questionFocus}

CONTENT:
${content.slice(0, 7000)}

Generate exactly ${numQuestions} MCQ questions. Return ONLY a valid JSON array, no explanation, no markdown:
[
  {
    "question": "What was the main change made to the Walk app?",
    "options": ["A. It was removed from the app store", "B. It is now available on Google Play Store", "C. It was merged with the TV app", "D. It now requires a subscription"],
    "correct": "B",
    "explanation": "The Walk app was made available on the Google Play Store in this sprint."
  }
]

Rules:
- Questions must be directly based on the content provided above
- Test practical knowledge the support team needs to handle real member queries
- Wrong options must be plausible but clearly incorrect
- Each question must have exactly 4 options labeled A, B, C, D
- "correct" must be exactly one of: "A", "B", "C", or "D"
- Return ONLY the JSON array`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-haiku-4-5-20251001',
        max_tokens: 4000,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      return res.status(response.status).json({
        error: err.error?.message || `API returned ${response.status}`
      });
    }

    const data = await response.json();
    const raw = (data.content?.[0]?.text || '').trim();

    const match = raw.match(/\[[\s\S]*\]/);
    if (!match) {
      return res.status(500).json({ error: 'Could not parse questions from AI response', raw });
    }

    const questions = JSON.parse(match[0]);
    if (!Array.isArray(questions) || questions.length === 0) {
      return res.status(500).json({ error: 'AI returned empty question list' });
    }

    return res.json({ questions, count: questions.length });

  } catch (e) {
    return res.status(500).json({ error: e.message });
  }
}
