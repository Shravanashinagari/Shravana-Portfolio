import express from 'express';
import mongoose from 'mongoose';
import { mkdir, appendFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { profile, projects } from './seed.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const app = express();
app.use(express.json({ limit: '16kb' }));
const schema = new mongoose.Schema({
  name: String, email: String, message: String
}, { timestamps: true });
const Message = mongoose.model('Message', schema);
let connectionPromise;
async function connectDatabase() {
  if (!process.env.MONGODB_URI) return false;
  if (!connectionPromise) {
    connectionPromise = mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000
    }).catch(error => {
      connectionPromise = undefined;
      throw error;
    });
  }
  await connectionPromise;
  return true;
}


const htmlText = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
app.get('/api/resume', (req, res) => {
  const t = htmlText;
  const items = list => list.map(item => '<p><strong>' + t(item.title) + '</strong> · ' + t(item.issuer || item.place) + ' · ' + t(item.period) + '</p>').join('');
  const document = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${t(profile.name)} — Resume</title><style>body{font:16px/1.6 Arial,sans-serif;max-width:760px;margin:48px auto;padding:0 24px;color:#182334}h1{font-size:40px;margin-bottom:0}h2{border-bottom:1px solid #d6a026;margin-top:30px}p{margin-top:0}button{padding:10px 16px}@media print{button{display:none}}</style></head><body><button onclick="window.print()">Print / Save as PDF</button><h1>${t(profile.name)}</h1><p>${t(profile.role)} · ${t(profile.email)}</p><h2>Profile</h2><p>${t(profile.description)}</p><h2>Experience</h2>${items(profile.experience)}<h2>Education</h2>${items(profile.education)}<h2>Skills</h2><p>${t(profile.skills.flatMap(s => s.items).join(', '))}</p><h2>Projects</h2>${projects.map(p => '<p><strong>' + t(p.title) + '</strong> — ' + t(p.description) + '</p>').join('')}</body></html>`;
  if (req.query.download === '1') res.setHeader('Content-Disposition', 'attachment; filename="portfolio-resume.html"');
  res.type('html').send(document);
});

app.get('/api/portfolio', (_req, res) => res.json({ profile, projects }));
app.post('/api/contact', async (req, res, next) => {
  try {
    const { name, email, message } = req.body ?? {};
    if (typeof name !== 'string' || !name.trim() || name.length > 100 ||
        typeof email !== 'string' || email.length > 254 || !email.includes("@") || !email.split("@")[1]?.includes(".") ||
        typeof message !== 'string' || !message.trim() || message.length > 5000) {
      return res.status(400).json({ error: 'Please provide a name, valid email, and message.' });
    }
    const entry = { name: name.trim(), email: email.trim(), message: message.trim(), createdAt: new Date() };
    if (await connectDatabase()) await Message.create(entry);
    else if (process.env.VERCEL) {
      return res.status(503).json({ error: 'Contact storage is not configured.' });
    } else {
      const dir = path.join(root, 'server', 'data');
      await mkdir(dir, { recursive: true });
      await appendFile(path.join(dir, 'messages.jsonl'), JSON.stringify(entry) + '\n');
    }
    res.status(201).json({ message: 'Your message has been saved. Thank you for reaching out!' });
  } catch (error) { next(error); }
});
app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ error: 'Unable to save your message. Please try again.' });
});
export default app;
