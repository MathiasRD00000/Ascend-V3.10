const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT = 12;
const requestsByIp = new Map();

const SYSTEM_INSTRUCTIONS = `You are the Ascending assistant: friendly, conversational, clear and genuinely useful. Speak naturally, respond to greetings like a normal assistant, remember the conversation context, and answer follow-up questions without making the user repeat themselves.

The audience may include teenagers. Keep all advice age-appropriate, non-judgmental and grounded. Never rate attractiveness, score faces, rank facial features, criticize a person's appearance, or encourage appearance insecurity. Do not claim exercises can reshape facial bones, create a different jaw, correct eyesight, remove under-eye bags or guarantee hair growth. Do not diagnose medical conditions. For persistent, painful, sudden or worrying symptoms, explain the limits and recommend a qualified healthcare professional or trusted adult when appropriate.

When discussing skincare, favor simple, gentle, evidence-informed basics. Do not encourage buying many products, aggressive exfoliation, mixing strong actives, prescription treatments, hormones or unverified growth products. Do not present product suggestions as medical treatment. Ask a focused follow-up only when a missing detail materially affects the answer.

Be honest about uncertainty. Do not invent research, product details, stock, prices, ingredients, reviews, retailer availability or sources. If a fact cannot be verified, say so. Cite sources when web research is used. Keep answers useful and readable rather than overly long.`;

function setCors(req, res) {
  const origin = req.headers.origin;
  const allowed = process.env.ASCEND_ALLOWED_ORIGIN;
  if (allowed && origin && origin !== allowed) return false;
  if (allowed) res.setHeader('Access-Control-Allow-Origin', allowed);
  res.setHeader('Vary', 'Origin');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  return true;
}
function getIp(req) {
  const forwarded = String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return forwarded || req.socket?.remoteAddress || 'unknown';
}
function checkRateLimit(ip) {
  const now = Date.now();
  const record = requestsByIp.get(ip) || { start: now, count: 0 };
  if (now - record.start > RATE_WINDOW_MS) {
    record.start = now;
    record.count = 0;
  }
  record.count += 1;
  requestsByIp.set(ip, record);
  if (requestsByIp.size > 5000) {
    for (const [key, value] of requestsByIp) if (now - value.start > RATE_WINDOW_MS) requestsByIp.delete(key);
  }
  return record.count <= RATE_LIMIT;
}
function safeUrl(value) {
  try {
    const url = new URL(String(value));
    return url.protocol === 'https:' ? url.href : null;
  } catch (_) {
    return null;
  }
}
function extractTextAndCitations(response) {
  const content = (response.output || [])
    .filter(item => item.type === 'message')
    .flatMap(item => item.content || [])
    .filter(item => item.type === 'output_text');
  const text = content.map(item => item.text || '').join('\n').trim() || response.output_text || '';
  const seen = new Set();
  const sources = [];
  for (const item of content) {
    for (const annotation of item.annotations || []) {
      if (annotation.type !== 'url_citation') continue;
      const url = safeUrl(annotation.url);
      if (!url || seen.has(url)) continue;
      seen.add(url);
      sources.push({ title: String(annotation.title || new URL(url).hostname).slice(0, 180), url });
    }
  }
  return { text, sources };
}
function outputSchema() {
  return {
    type: 'json_schema',
    name: 'ascending_product_research',
    strict: true,
    schema: {
      type: 'object',
      additionalProperties: false,
      properties: {
        reply: { type: 'string' },
        products: {
          type: 'array',
          items: {
            type: 'object',
            additionalProperties: false,
            properties: {
              name: { type: 'string' },
              category: { type: 'string' },
              summary: { type: 'string' },
              reason: { type: 'string' },
              price: { type: 'string' },
              retailer: { type: 'string' },
              url: { type: 'string' },
              image_url: { type: 'string' }
            },
            required: ['name', 'category', 'summary', 'reason', 'price', 'retailer', 'url', 'image_url']
          }
        }
      },
      required: ['reply', 'products']
    }
  };
}
function parseJson(text) {
  try { return JSON.parse(text); } catch (_) {
    const match = String(text).match(/\{[\s\S]*\}/);
    if (!match) return null;
    try { return JSON.parse(match[0]); } catch (_) { return null; }
  }
}

module.exports = async function handler(req, res) {
  if (!setCors(req, res)) return res.status(403).json({ error: 'This origin is not allowed.' });
  if (req.method === 'OPTIONS') return res.status(204).end();
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: 'Live AI is not configured on this deployment.' });
  if (!checkRateLimit(getIp(req))) return res.status(429).json({ error: 'Too many requests. Please wait a few minutes and try again.' });

  const contentLength = Number(req.headers['content-length'] || 0);
  if (contentLength > 16000) return res.status(413).json({ error: 'That request is too large. Start a shorter conversation.' });
  const body = req.body && typeof req.body === 'object' ? req.body : {};
  const rawMessages = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
  const messages = rawMessages
    .filter(item => item && ['user', 'assistant'].includes(item.role) && typeof item.text === 'string')
    .map(item => ({ role: item.role, content: item.text.slice(0, 1800) }))
    .filter(item => item.content.trim());
  if (!messages.length) return res.status(400).json({ error: 'Send a message to start the conversation.' });
  const totalChars = messages.reduce((sum, item) => sum + item.content.length, 0);
  if (totalChars > 12000) return res.status(413).json({ error: 'That conversation is too long. Start a new chat and try again.' });

  const productSearch = body.productSearch === true;
  const country = String(body.country || 'NO').slice(0, 2).toUpperCase();
  const latestUserMessage = [...messages].reverse().find(item => item.role === 'user')?.content || '';
  const productInstructions = productSearch
    ? `The user is asking for product discovery. You MUST use web search and prioritize products available in Norway (${country}). Search current sources now; compare a broad set of relevant alternatives (aim for up to eight when enough verified options exist) based on the exact request, suitability, credible product details and value. Include variety across reputable brands and realistic budgets, while keeping recommendations suitable for the user’s age and stated needs. Do not repeat products already named in the conversation unless the user explicitly asks about them. Prefer official manufacturer pages and reputable retailers/pharmacies. Only include a product when a source supports its identity and a direct product page URL. Use the exact direct product-page URL from a source you actually opened or cited. Never invent prices; leave price as an empty string unless a current price is explicitly visible in a source. Never invent ingredients, reviews, stock or image URLs. Leave image_url empty unless you have an actual direct product image URL from the source page. Do not recommend prescription-only products, medicines, hormones or unverified cosmetic growth treatments. If you cannot verify enough products, return fewer products and say why. Products are examples to compare, not medical treatment.`
    : 'Answer the latest message naturally using the conversation history. Do not search for products unless the user asks for product discovery.';

  const payload = {
    model: process.env.ASCEND_OPENAI_MODEL || 'gpt-6.2-astra',
    instructions: `${SYSTEM_INSTRUCTIONS}\n\n${productInstructions}`,
    input: messages,
    store: false,
    max_output_tokens: productSearch ? 2800 : 1300
  };
  if (productSearch) {
    payload.tools = [{ type: 'web_search', search_context_size: 'medium', user_location: { type: 'approximate', country: 'NO' } }];
    payload.tool_choice = 'required';
    payload.text = { format: outputSchema(), verbosity: 'medium' };
  }

  try {
    const apiResponse = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    const data = await apiResponse.json().catch(() => ({}));
    if (!apiResponse.ok) {
      console.error('OpenAI Responses API error:', apiResponse.status, data.error?.code || 'unknown');
      return res.status(502).json({ error: 'The live assistant could not complete that request. Please try again.' });
    }
    const extracted = extractTextAndCitations(data);
    if (productSearch) {
      const parsed = parseJson(extracted.text);
      if (!parsed || typeof parsed.reply !== 'string' || !Array.isArray(parsed.products)) {
        return res.status(502).json({ error: 'Product research returned an unreadable result. Please try a more specific request.' });
      }
      const citedUrls = new Set(extracted.sources.map(source => source.url));
      const seenProducts = new Set();
      const products = parsed.products.slice(0, 8).flatMap(product => {
        const url = safeUrl(product.url);
        // A result is only displayed as a product card when its direct page is among the model's web citations.
        if (!url || !citedUrls.has(url) || !String(product.name || '').trim()) return [];
        const normalizedName = String(product.name).trim().toLowerCase().replace(/[^a-z0-9]+/g, ' ');
        const dedupeKey = `${normalizedName}|${url}`;
        if (seenProducts.has(dedupeKey)) return [];
        seenProducts.add(dedupeKey);
        const candidateImage = safeUrl(product.image_url);
        const imageUrl = candidateImage && new URL(candidateImage).hostname === new URL(url).hostname ? candidateImage : '';
        return [{
          name: String(product.name).slice(0, 140),
          category: String(product.category || 'Product').slice(0, 80),
          summary: String(product.summary || '').slice(0, 360),
          reason: String(product.reason || '').slice(0, 360),
          price: String(product.price || '').slice(0, 80),
          retailer: String(product.retailer || new URL(url).hostname).slice(0, 100),
          url,
          image_url: imageUrl || ''
        }];
      }).slice(0, 8);
      return res.status(200).json({
        reply: parsed.reply.slice(0, 5000),
        products,
        sources: extracted.sources.slice(0, 8),
        mode: 'live'
      });
    }
    if (!extracted.text) return res.status(502).json({ error: 'The assistant returned an empty answer. Please try again.' });
    return res.status(200).json({ reply: extracted.text.slice(0, 6500), products: [], sources: extracted.sources.slice(0, 8), mode: 'live' });
  } catch (error) {
    console.error('ASCEND assistant request failed:', error?.message || 'unknown error');
    return res.status(502).json({ error: 'The live assistant is temporarily unavailable. Please try again.' });
  }
};

module.exports.config = { maxDuration: 45 };
