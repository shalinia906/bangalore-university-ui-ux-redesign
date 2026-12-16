import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import fs from 'node:fs';
import path from 'node:path';

const app = express();
app.use(express.json({ limit: '1mb' }));

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, 'src', 'data');
const PAGE_DIR = path.join(ROOT, 'src', 'pages');
const allowedExt = new Set(['.ts', '.tsx', '.md', '.json']);

function collectKnowledge() {
  const files: string[] = [];
  for (const dir of [DATA_DIR, PAGE_DIR]) {
    if (!fs.existsSync(dir)) continue;
    for (const name of fs.readdirSync(dir)) {
      const full = path.join(dir, name);
      if (fs.statSync(full).isFile() && allowedExt.has(path.extname(name))) files.push(full);
    }
  }
  return files.map(file => ({
    file: path.relative(ROOT, file),
    text: fs.readFileSync(file, 'utf8').replace(/\s+/g, ' ').slice(0, 50000),
  }));
}

const scholarCache = new Map<string, { savedAt: number; metrics: Record<string,string> }>();
app.get('/api/google-scholar', async (req, res) => {
  const rawUrl = String(req.query.url || '').trim();
  let profileUrl: URL;
  try { profileUrl = new URL(rawUrl); } catch { return res.status(400).json({ error: 'Provide a valid Google Scholar profile URL.' }); }
  if (!['scholar.google.com','scholar.google.co.in'].includes(profileUrl.hostname) || !profileUrl.pathname.startsWith('/citations')) {
    return res.status(400).json({ error: 'Only exact Google Scholar citation-profile URLs are supported.' });
  }
  if (!profileUrl.searchParams.get('user')) return res.status(400).json({ error: 'The Google Scholar profile URL must include its user identifier.' });
  const cacheKey = profileUrl.toString();
  const cached = scholarCache.get(cacheKey);
  if (cached && Date.now() - cached.savedAt < 6 * 60 * 60 * 1000) return res.json({ metrics: cached.metrics, cached: true });
  try {
    const response = await fetch(cacheKey, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; BangaloreUniversityPortal/1.0)', 'Accept-Language': 'en-US,en;q=0.9' }, signal: AbortSignal.timeout(12000) });
    if (!response.ok) throw new Error(`Google Scholar returned HTTP ${response.status}.`);
    const html = await response.text();
    const table = html.match(/<table[^>]*id=["']gsc_rsb_st["'][^>]*>([\s\S]*?)<\/table>/i)?.[1] || '';
    const values = [...table.matchAll(/<td[^>]*class=["']gsc_rsb_std["'][^>]*>([\s\S]*?)<\/td>/gi)].map(match => match[1].replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').trim());
    if (values.length < 6) throw new Error('Google Scholar did not return its citation metrics. It may be rate-limiting automated requests; enter verified values manually in the CMS.');
    const metrics = { citations: values[0], citationsSince2021: values[1], hIndex: values[2], hIndexSince2021: values[3], i10Index: values[4], i10IndexSince2021: values[5] };
    scholarCache.set(cacheKey, { savedAt: Date.now(), metrics });
    res.setHeader('Cache-Control', 'private, max-age=300');
    return res.json({ metrics, cached: false });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unable to retrieve Google Scholar metrics.';
    return res.status(502).json({ error: message });
  }
});

const knowledge = collectKnowledge();
const stop = new Set('the a an and or of to in is are for on with about tell me how what where when who do does can i university bangalore'.split(' '));
function relevantContext(question: string) {
  const terms = question.toLowerCase().split(/[^a-z0-9]+/).filter(x => x.length > 2 && !stop.has(x));
  return knowledge.map(k => {
    const low = k.text.toLowerCase();
    let score = 0;
    for (const t of terms) score += (low.match(new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
    return { ...k, score };
  }).filter(x => x.score > 0).sort((a,b)=>b.score-a.score).slice(0,6)
    .map(x => `SOURCE: ${x.file}\n${x.text.slice(0,12000)}`).join('\n\n');
}

function cleanLiteral(value: string) {
  return value.replace(/\\n/g, ' ').replace(/\\'/g, "'").replace(/\\"/g, '"').replace(/\s+/g, ' ').trim();
}

function localAnswer(question: string, context: string) {
  const q = question.toLowerCase();

  // High-confidence visitor answers from structured Bangalore University project data.
  const facilitiesText = knowledge.find(k => k.file.replace(/\\/g, '/').endsWith('src/data/facilities.ts'))?.text || '';
  if (facilitiesText && /(jnana bharathi|jnanabharathi|campus).*(facilit|location)|facilit.*(jnana bharathi|jnanabharathi|campus)|campus locations?/i.test(question)) {
    const names = [...facilitiesText.matchAll(/name:\s*'([^']+)'/g)].map(m => cleanLiteral(m[1]));
    const locations = [...facilitiesText.matchAll(/location:\s*'([^']+)'/g)].map(m => cleanLiteral(m[1]));
    const pairs = names.slice(0, 8).map((name, i) => locations[i] ? `${name} — ${locations[i]}` : name);
    if (pairs.length) return `The Jnana Bharathi campus information available on this website includes ${pairs.join('; ')}. You can open the Facilities or Campus Map section for more details and directions.`;
  }

  const academics = knowledge.find(k => k.file.replace(/\\/g, '/').endsWith('src/data/academics.ts'))?.text || '';
  if (academics && /(department|dept|computer applications|computer science|mca)/i.test(question)) {
    const blocks = academics.split(/\},\s*\{/);
    const terms = q.split(/[^a-z0-9]+/).filter(x => x.length > 2 && !stop.has(x));
    const ranked = blocks.map(block => {
      const low = block.toLowerCase();
      let score = 0;
      for (const t of terms) if (low.includes(t)) score += 1;
      if (q.includes('computer applications') && low.includes('computer science & applications')) score += 10;
      return { block, score };
    }).filter(x => x.score > 0).sort((a,b) => b.score - a.score);
    const block = ranked[0]?.block || '';
    const name = block.match(/name:\s*'([^']+)'/)?.[1];
    const location = block.match(/location:\s*'([^']+)'/)?.[1];
    const email = block.match(/contactEmail:\s*'([^']+)'/)?.[1];
    const phone = block.match(/contactPhone:\s*'([^']+)'/)?.[1];
    if (name) {
      const parts = [`The ${cleanLiteral(name)} is part of Bangalore University.`];
      if (location) parts.push(`It is located at ${cleanLiteral(location)}.`);
      if (email) parts.push(`The department email listed on this website is ${cleanLiteral(email)}.`);
      if (phone) parts.push(`The listed contact number is ${cleanLiteral(phone)}.`);
      parts.push('You can open the University Departments section for the full department profile.');
      return parts.join(' ');
    }
  }

  if (!context) return 'I could not find verified information for that question in the current Bangalore University website. Please check the relevant university section or contact the university office for confirmation.';

  // Extract readable content values, then rank them against the visitor question.
  const terms = q.split(/[^a-z0-9]+/).filter(x => x.length > 2 && !stop.has(x));
  const literals = [...context.matchAll(/['"`]([^'"`]{24,320})['"`]/g)]
    .map(m => cleanLiteral(m[1]))
    .filter(x => !/[{}<>]|className|import |export |href=|src=|=>|localStorage|function\s|https?:\/\//i.test(x))
    .map(text => ({ text, score: terms.reduce((n,t)=>n+(text.toLowerCase().includes(t)?1:0),0) }))
    .filter(x => x.score > 0)
    .sort((a,b)=>b.score-a.score)
    .filter((x,i,a)=>a.findIndex(y=>y.text===x.text)===i)
    .slice(0,4)
    .map(x=>x.text);
  if (literals.length) return `According to the information available on the Bangalore University website, ${literals.join(' ')}`;
  return 'I found a related Bangalore University section, but there is not enough clear verified information in the current website data to answer confidently. Please open the relevant section for details.';
}
const OUT_OF_SCOPE_RESPONSE = 'Sorry, I can assist only with information related to Bangalore University, including its departments, centres, facilities, admissions, examinations and official services.';
const BU_MENTION = /\b(bangalore\s+university|ಬೆಂಗಳೂರು\s+ವಿಶ್ವವಿದ್ಯಾಲಯ|b\.?u\.?\s+(?:portal|website|university))\b/i;
const BU_TOPICS = /\b(admission|admissions|eligibility|syllabus|curriculum|department|faculty|faculties|professor|registrar|vice[- ]chancellor|examination|exam|timetable|hall ticket|result|revaluation|uucms|in(hawk|hawk)|fee payment|online payment|scholarship|hostel|library|campus|jnana bharathi|jnanabharathi|centre|center|cell|facility|facilities|course|courses|programme|program|affiliated college|affiliation|naac|nirf|administration|contact|enquiry|research|scholar|google scholar)\b/i;
const EXTERNAL_INSTITUTION = /\b[A-Z][A-Za-z&.'-]*(?:\s+[A-Z][A-Za-z&.'-]*){0,4}\s+(?:University|College|Institute|School)\b/;
const UNRELATED_INTENT = /\b(weather|forecast|temperature|lunch|breakfast|dinner|recipe|horoscope|stock price|share price|movie|song|celebrity|relationship advice|personal advice|joke)\b/i;
const GENERIC_QUERY_WORDS = new Set('the a an and or of to in is are for on with about tell me how what where when who do does can i my your their its this that please give show explain find get from at by'.split(' '));
function isOutOfScope(question: string, context: string) {
  const q = question.trim();
  if (UNRELATED_INTENT.test(q)) return true;
  if (EXTERNAL_INSTITUTION.test(q) && !BU_MENTION.test(q)) return true;
  if (!BU_MENTION.test(q) && !BU_TOPICS.test(q)) return true;
  if (!context.trim()) return true;
  // Require at least one meaningful question term to occur in the retrieved university content.
  const terms = q.toLowerCase().split(/[^a-z0-9]+/).filter(term => term.length > 3 && !GENERIC_QUERY_WORDS.has(term) && !['bangalore','university','college','admission','admissions','department','faculty','examination','exam','syllabus','campus','centre','center','facilities','facility'].includes(term));
  const contextLower = context.toLowerCase();
  if (BU_MENTION.test(q)) return false;
  return !terms.some(term => contextLower.includes(term));
}
function fallback(question: string, context: string) {
  if (isOutOfScope(question, context)) return OUT_OF_SCOPE_RESPONSE;
  return localAnswer(question, context);
}

app.post('/api/ai-assistant', async (req, res) => {
  const question = String(req.body?.question || '').trim();
  if (!question) return res.status(400).json({ answer: 'Please enter a question.' });
  const context = relevantContext(question);
  if (isOutOfScope(question, context)) return res.json({ answer: OUT_OF_SCOPE_RESPONSE, source: undefined, suggestedActions: [], quickFollowUps: [] });
  const key = process.env.GEMINI_API_KEY;
  if (!key) return res.json({ answer: fallback(question, context), source: 'Bangalore University website data', suggestedActions: [], quickFollowUps: [] });
  try {
    const ai = new GoogleGenAI({ apiKey: key });
    const prompt = `You are the Bangalore University website assistant. Answer ONLY from the supplied Bangalore University website context. Never answer about another college, university, institution, or unrelated topic. Do not infer or supply information absent from the supplied context. Do not invent dates, fees, phone numbers, rankings, accreditation, eligibility, or policies. If the context does not support the answer, say that clearly. Prefer concise, student-friendly answers written as proper natural English sentences. Never expose source code, filenames, file paths, raw retrieved context, JSON, implementation details, or labels such as SOURCE/Source. Summarize the verified information for the visitor. Internal links may be suggested only when obvious from the context.\n\nQUESTION:\n${question}\n\nWEBSITE CONTEXT:\n${context || '(No matching verified context found.)'}`;
    const result = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt });
    res.json({ answer: result.text || fallback(question, context), source: 'Bangalore University website knowledge base', suggestedActions: [], quickFollowUps: [] });
  } catch (error) {
    console.error('AI assistant backend error', error);
    res.json({ answer: fallback(question, context), source: 'Bangalore University website data', suggestedActions: [], quickFollowUps: [] });
  }
});

const vite = await createViteServer({ server: { middlewareMode: true }, appType: 'spa' });
app.use(vite.middlewares);
const port = Number(process.env.PORT || 3000);
app.listen(port, '0.0.0.0', () => console.log(`Bangalore University site running at http://localhost:${port}`));
