import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { MongoClient } from 'mongodb';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');
const DIST_DIR = path.join(__dirname, '..', 'dist');

const PORT = process.env.PORT || 3001;
const MONGODB_URI = process.env.MONGODB_URI || '';

const app = express();
app.use(cors());
app.use(express.json({ limit: '2mb' }));

// Persistence layer: MongoDB when configured & reachable, otherwise local JSON file fallback
let db = null;
let storageMode = 'json-fallback';

function ensureJsonStore() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(STORE_PATH)) {
    fs.writeFileSync(
      STORE_PATH,
      JSON.stringify(
        {
          preferences: {
            pinnedByMode: {},
            hiddenByMode: {},
            customOrderByMode: {},
            learnedWeights: {},
            feedbackStats: {
              helpfulCount: 0,
              notHelpfulCount: 0,
              lastUpdated: null,
            },
          },
          history: [],
          feedbackLogs: [],
        },
        null,
        2
      )
    );
  }
}

function readJsonStore() {
  ensureJsonStore();
  try {
    return JSON.parse(fs.readFileSync(STORE_PATH, 'utf-8'));
  } catch {
    return { preferences: {}, history: [], feedbackLogs: [] };
  }
}

function writeJsonStore(data) {
  ensureJsonStore();
  fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2));
}

async function initDatabase() {
  ensureJsonStore();
  if (!MONGODB_URI) {
    storageMode = 'json-fallback';
    return;
  }
  try {
    const client = new MongoClient(MONGODB_URI, {
      serverSelectionTimeoutMS: 2500,
    });
    await client.connect();
    db = client.db('webmorph');
    storageMode = 'mongodb';
    console.log('[WebMorph Server] Connected to MongoDB.');
  } catch (err) {
    storageMode = 'json-fallback';
    console.warn('[WebMorph Server] MongoDB unavailable, using JSON file fallback:', err.message);
  }
}

// Server-side rule-based intent detector (plus optional OpenAI/Gemini API if key is set)
const SERVER_MODE_RULES = [
  {
    mode: 'failed_transactions',
    category: 'Payments & Incident Forensics',
    keywords: ['fail', 'failed', 'failure', 'transaction', 'transactions', 'payment', 'payments', 'declined', 'gateway', 'stripe', 'adyen', 'razorpay', 'webhook', '3ds', 'timeout'],
  },
  {
    mode: 'sales_analysis',
    category: 'Revenue & Commercial Analytics',
    keywords: ['sales', 'revenue', 'mrr', 'arr', 'forecast', 'conversion', 'funnel', 'product', 'products', 'report', 'monthly', 'month'],
  },
  {
    mode: 'customer_retention',
    category: 'Customer Lifecycle & Churn Prevention',
    keywords: ['customer', 'customers', 'stopped', 'purchasing', 'churn', 'churned', 'retention', 'inactive', 'lapsed', 'cohort', 'segments', 'winback'],
  },
  {
    mode: 'system_health',
    category: 'Infrastructure & Observability',
    keywords: ['system', 'health', 'monitor', 'monitoring', 'latency', 'cpu', 'memory', 'uptime', 'server', 'api', 'service', 'telemetry', 'outage'],
  },
  {
    mode: 'urgent_tasks',
    category: 'Operations & SLA Triage',
    keywords: ['task', 'tasks', 'urgent', 'urgently', 'critical', 'asap', 'immediately', 'sla', 'blocker', 'overdue', 'escalate', 'priority'],
  },
];

async function classifyWithOptionalAI(query) {
  const geminiKey = process.env.GEMINI_API_KEY;
  const openAiKey = process.env.OPENAI_API_KEY;

  if (geminiKey) {
    try {
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Classify this user intent into one of: default, failed_transactions, sales_analysis, customer_retention, system_health, urgent_tasks. Return strict JSON: {"mode":"...","urgency":"low|medium|high|critical","keywords":["..."]}. Query: "${query}"`,
                  },
                ],
              },
            ],
          }),
        }
      );
      if (resp.ok) {
        const json = await resp.json();
        const text = json?.candidates?.[0]?.content?.parts?.[0]?.text || '';
        const match = text.match(/\{[\s\S]*\}/);
        if (match) {
          return { ...JSON.parse(match[0]), detectionSource: 'ai-api' };
        }
      }
    } catch {
      // fall through to rule engine
    }
  }

  if (openAiKey) {
    try {
      const resp = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          response_format: { type: 'json_object' },
          messages: [
            {
              role: 'system',
              content:
                'Classify user workspace intent into mode (default|failed_transactions|sales_analysis|customer_retention|system_health|urgent_tasks), urgency (low|medium|high|critical), and keywords array.',
            },
            { role: 'user', content: query },
          ],
        }),
      });
      if (resp.ok) {
        const json = await resp.json();
        const parsed = JSON.parse(json.choices?.[0]?.message?.content || '{}');
        if (parsed.mode) {
          return { ...parsed, detectionSource: 'ai-api' };
        }
      }
    } catch {
      // fall through to rule engine
    }
  }

  return null;
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'WebMorph Adaptive Engine API',
    storageMode,
    aiConfigured: Boolean(process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY),
    timestamp: new Date().toISOString(),
  });
});

app.post('/api/intent', async (req, res) => {
  const { query = '', source = 'rule-engine' } = req.body || {};
  const trimmed = String(query).trim();
  if (!trimmed) {
    return res.status(400).json({ error: 'Query is required' });
  }

  const aiResult = await classifyWithOptionalAI(trimmed);
  if (aiResult && aiResult.mode) {
    return res.json({
      intent: {
        mode: aiResult.mode,
        urgency: aiResult.urgency || 'medium',
        keywords: Array.isArray(aiResult.keywords) ? aiResult.keywords.slice(0, 6) : [],
        detectionSource: 'ai-api',
      },
    });
  }

  const normalized = trimmed.toLowerCase();
  const tokens = normalized.replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter(Boolean);
  let bestMode = 'default';
  let bestHits = 0;
  const matched = [];

  for (const rule of SERVER_MODE_RULES) {
    const hits = tokens.filter((t) => rule.keywords.includes(t));
    if (hits.length > bestHits) {
      bestHits = hits.length;
      bestMode = rule.mode;
      matched.splice(0, matched.length, ...new Set(hits));
    }
  }

  return res.json({
    intent: {
      mode: bestMode,
      keywords: matched,
      detectionSource: source === 'demo-preset' ? 'demo-preset' : 'rule-engine',
    },
  });
});

app.get('/api/preferences', async (_req, res) => {
  if (db) {
    const doc = await db.collection('preferences').findOne({ _id: 'default-user' });
    return res.json(doc?.data || readJsonStore().preferences);
  }
  const store = readJsonStore();
  res.json(store.preferences);
});

app.put('/api/preferences', async (req, res) => {
  const prefs = req.body || {};
  if (db) {
    await db
      .collection('preferences')
      .updateOne({ _id: 'default-user' }, { $set: { data: prefs } }, { upsert: true });
    return res.json({ ok: true, storageMode });
  }
  const store = readJsonStore();
  store.preferences = prefs;
  writeJsonStore(store);
  res.json({ ok: true, storageMode });
});

app.post('/api/preferences/reset', async (_req, res) => {
  const emptyPrefs = {
    pinnedByMode: {},
    hiddenByMode: {},
    customOrderByMode: {},
    learnedWeights: {},
    feedbackStats: { helpfulCount: 0, notHelpfulCount: 0, lastUpdated: null },
  };
  if (db) {
    await db
      .collection('preferences')
      .updateOne({ _id: 'default-user' }, { $set: { data: emptyPrefs } }, { upsert: true });
  } else {
    const store = readJsonStore();
    store.preferences = emptyPrefs;
    writeJsonStore(store);
  }
  res.json(emptyPrefs);
});

app.get('/api/history', async (_req, res) => {
  if (db) {
    const items = await db
      .collection('history')
      .find({})
      .sort({ createdAt: -1 })
      .limit(50)
      .toArray();
    return res.json(items);
  }
  const store = readJsonStore();
  res.json(store.history || []);
});

app.post('/api/history', async (req, res) => {
  const entry = req.body;
  if (!entry?.id) {
    return res.status(400).json({ error: 'Invalid history entry' });
  }
  if (db) {
    await db.collection('history').updateOne({ id: entry.id }, { $set: entry }, { upsert: true });
  } else {
    const store = readJsonStore();
    store.history = [entry, ...(store.history || []).filter((h) => h.id !== entry.id)].slice(0, 50);
    writeJsonStore(store);
  }
  res.status(201).json(entry);
});

app.patch('/api/history/:id', async (req, res) => {
  const { id } = req.params;
  const patch = req.body || {};
  if (db) {
    await db.collection('history').updateOne({ id }, { $set: patch });
  } else {
    const store = readJsonStore();
    store.history = (store.history || []).map((h) => (h.id === id ? { ...h, ...patch } : h));
    writeJsonStore(store);
  }
  res.json({ ok: true });
});

app.delete('/api/history/:id', async (req, res) => {
  const { id } = req.params;
  if (db) {
    await db.collection('history').deleteOne({ id });
  } else {
    const store = readJsonStore();
    store.history = (store.history || []).filter((h) => h.id !== id);
    writeJsonStore(store);
  }
  res.json({ ok: true });
});

app.post('/api/feedback', async (req, res) => {
  const log = { ...req.body, receivedAt: new Date().toISOString() };
  if (db) {
    await db.collection('feedbackLogs').insertOne(log);
  } else {
    const store = readJsonStore();
    store.feedbackLogs = [log, ...(store.feedbackLogs || [])].slice(0, 100);
    writeJsonStore(store);
  }
  res.json({ ok: true, storageMode });
});

// Serve production Vite build when present
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

initDatabase().then(() => {
  app.listen(PORT, () => {
    console.log(`[WebMorph Server] Listening on http://localhost:${PORT} (${storageMode})`);
  });
});
