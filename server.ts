import express from 'express';
import { createServer as createViteServer } from 'vite';
import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const db = new Database('spoorthy.db');

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,
    imageUrl TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    icon TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT NOT NULL,
    message TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Seed initial data if empty
const postCount = db.prepare('SELECT COUNT(*) as count FROM posts').get() as { count: number };
if (postCount.count === 0) {
  const insertPost = db.prepare('INSERT INTO posts (title, excerpt, content, imageUrl) VALUES (?, ?, ?, ?)');
  insertPost.run(
    'Empowering Rural Education',
    'How our recent initiative is changing lives in rural communities.',
    'Education is the most powerful weapon which you can use to change the world. Our recent initiative focuses on providing quality education to children in rural areas, equipping them with the necessary tools and knowledge to build a better future. We have established new learning centers, distributed educational materials, and trained local teachers to ensure sustainable impact.',
    'https://picsum.photos/seed/education1/800/600'
  );
  insertPost.run(
    'Annual Health Camp Success',
    'Providing essential healthcare services to over 500 individuals.',
    'Health is wealth. Our annual health camp was a resounding success, reaching over 500 individuals who previously lacked access to basic healthcare services. We offered free check-ups, distributed essential medicines, and conducted awareness sessions on hygiene and nutrition. We are grateful to our dedicated team of volunteer doctors and nurses who made this possible.',
    'https://picsum.photos/seed/health1/800/600'
  );
}

const serviceCount = db.prepare('SELECT COUNT(*) as count FROM services').get() as { count: number };
if (serviceCount.count === 0) {
  const insertService = db.prepare('INSERT INTO services (title, description, icon) VALUES (?, ?, ?)');
  insertService.run('Babysitting', 'Nursery, LKG, UKG with a fun and engaging curriculum.', 'Baby');
  insertService.run('Tuition', 'Comprehensive tuition for 1st STD to 10th STD students.', 'BookOpen');
  insertService.run('Teacher Training', 'Nursery Teacher\'s Training Diploma Course for aspiring educators.', 'GraduationCap');
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.get('/api/posts', (req, res) => {
    const posts = db.prepare('SELECT * FROM posts ORDER BY createdAt DESC').all();
    res.json(posts);
  });

  app.post('/api/posts', (req, res) => {
    const { title, excerpt, content, imageUrl } = req.body;
    const stmt = db.prepare('INSERT INTO posts (title, excerpt, content, imageUrl) VALUES (?, ?, ?, ?)');
    const info = stmt.run(title, excerpt, content, imageUrl);
    res.json({ id: info.lastInsertRowid });
  });

  app.delete('/api/posts/:id', (req, res) => {
    const stmt = db.prepare('DELETE FROM posts WHERE id = ?');
    stmt.run(req.params.id);
    res.json({ success: true });
  });

  app.get('/api/services', (req, res) => {
    const services = db.prepare('SELECT * FROM services ORDER BY createdAt DESC').all();
    res.json(services);
  });

  app.post('/api/services', (req, res) => {
    const { title, description, icon } = req.body;
    const stmt = db.prepare('INSERT INTO services (title, description, icon) VALUES (?, ?, ?)');
    const info = stmt.run(title, description, icon);
    res.json({ id: info.lastInsertRowid });
  });

  app.delete('/api/services/:id', (req, res) => {
    const stmt = db.prepare('DELETE FROM services WHERE id = ?');
    stmt.run(req.params.id);
    res.json({ success: true });
  });

  app.get('/api/messages', (req, res) => {
    const messages = db.prepare('SELECT * FROM messages ORDER BY createdAt DESC').all();
    res.json(messages);
  });

  app.post('/api/messages', (req, res) => {
    const { name, email, subject, message } = req.body;
    const stmt = db.prepare('INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)');
    const info = stmt.run(name, email, subject, message);
    res.json({ id: info.lastInsertRowid });
  });

  app.delete('/api/messages/:id', (req, res) => {
    const stmt = db.prepare('DELETE FROM messages WHERE id = ?');
    stmt.run(req.params.id);
    res.json({ success: true });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
