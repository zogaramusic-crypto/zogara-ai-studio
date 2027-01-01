import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import multer from 'multer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from 'node:fs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = Number(process.env.PORT || 3000);
const uploadsDir = path.join(__dirname, 'uploads');
fs.mkdirSync(uploadsDir, { recursive: true });
const upload = multer({
  dest: uploadsDir,
  limits: { fileSize: 100 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const allowed = file.fieldname === 'image'
      ? /^image\/(jpeg|png|webp|gif)$/.test(file.mimetype)
      : file.fieldname === 'audio'
        ? /^audio\/(mpeg|mp3|wav|x-wav|mp4|x-m4a|aac|ogg)$/.test(file.mimetype)
        : false;
    cb(allowed ? null : new Error('Unsupported file type.'), allowed);
  }
});

app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json({ limit: '2mb' }));
app.use(express.static(__dirname));

app.get('/api/health', (_req, res) => res.json({ ok: true, app: 'ZOGARA AI STUDIO', mode: process.env.APP_MODE || 'private' }));
app.get('/api/providers', (_req, res) => {
  res.json({ providers: [
    { id: 'runway', name: 'Runway', configured: Boolean(process.env.RUNWAY_API_KEY) },
    { id: 'kling', name: 'Kling', configured: Boolean(process.env.KLING_API_KEY) },
    { id: 'fal', name: 'fal.ai', configured: Boolean(process.env.FAL_KEY) },
    { id: 'replicate', name: 'Replicate', configured: Boolean(process.env.REPLICATE_API_TOKEN) }
  ]});
});

// Secure integration point: provider-specific request/response adapters are added here.
// This endpoint deliberately does not pretend to generate a video until a provider is configured.
app.post('/api/generate', upload.fields([{ name: 'image', maxCount: 1 }, { name: 'audio', maxCount: 1 }]), async (req, res) => {
  const { provider = 'runway', mode = 'text-to-video', prompt = '' } = req.body || {};
  const keys = { runway: 'RUNWAY_API_KEY', kling: 'KLING_API_KEY', fal: 'FAL_KEY', replicate: 'REPLICATE_API_TOKEN' };
  if (!keys[provider]) return res.status(400).json({ error: 'Unsupported provider.' });
  if (!process.env[keys[provider]]) return res.status(503).json({
    error: `${provider} is not connected yet. Add ${keys[provider]} to your server .env file and restart the app.`,
    code: 'PROVIDER_NOT_CONFIGURED'
  });
  if (!prompt.trim() && mode !== 'audio-to-video') return res.status(400).json({ error: 'Please enter a prompt.' });
  return res.status(501).json({ error: `The ${provider} adapter is not implemented yet. The secure connection point is ready; the next build step is wiring the provider's current API contract.`, code: 'ADAPTER_PENDING' });
});

app.get('*', (_req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.listen(port, () => console.log(`ZOGARA AI STUDIO running at http://localhost:${port}`));
