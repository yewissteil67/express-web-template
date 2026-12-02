import express from 'express';
import os from 'os';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT || 3000);
const APP_TITLE = process.env.APP_TITLE || 'DroidNode Web App';

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    title: APP_TITLE,
    node: process.version,
    arch: process.arch,
    platform: process.platform,
    uptimeSec: Math.floor(process.uptime()),
    memoryMB: Number((process.memoryUsage().rss / 1024 / 1024).toFixed(2)),
    cpus: os.cpus().length
  });
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(`[WEB] ${APP_TITLE} listening on http://127.0.0.1:${PORT}`);
});
