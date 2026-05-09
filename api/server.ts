import express from 'express';
import cors from 'cors';
import db from './database';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/tool-categories', (req, res) => {
  const categories = db.prepare('SELECT * FROM tool_categories ORDER BY sort_order').all();
  res.json(categories);
});

app.post('/api/tool-categories', (req, res) => {
  const { name, slug, icon, description, sort_order } = req.body;
  const stmt = db.prepare('INSERT INTO tool_categories (name, slug, icon, description, sort_order) VALUES (?, ?, ?, ?, ?)');
  const result = stmt.run(name, slug, icon, description, sort_order || 0);
  res.json({ id: result.lastInsertRowid, ...req.body });
});

app.put('/api/tool-categories/:id', (req, res) => {
  const { id } = req.params;
  const { name, slug, icon, description, sort_order } = req.body;
  const stmt = db.prepare('UPDATE tool_categories SET name = ?, slug = ?, icon = ?, description = ?, sort_order = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
  stmt.run(name, slug, icon, description, sort_order, id);
  res.json({ id, ...req.body });
});

app.delete('/api/tool-categories/:id', (req, res) => {
  const { id } = req.params;
  db.prepare('DELETE FROM tool_categories WHERE id = ?').run(id);
  res.json({ success: true });
});

app.get('/api/tools', (req, res) => {
  const { category_id, search } = req.query;
  let query = 'SELECT t.*, tc.name as category_name FROM tools t LEFT JOIN tool_categories tc ON t.category_id = tc.id WHERE 1=1';
  const params: any[] = [];
  
  if (category_id) {
    query += ' AND t.category_id = ?';
    params.push(category_id);
  }
  
  if (search) {
    query += ' AND (t.name LIKE ? OR t.description LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }
  
  query += ' ORDER BY t.featured DESC, t.sort_order';
  const tools = db.prepare(query).all(...params);
  res.json(tools);
});

app.get('/api/tools/:id', (req, res) => {
  const { id } = req.params;
  const tool = db.prepare('SELECT t.*, tc.name as category_name FROM tools t LEFT JOIN tool_categories tc ON t.category_id = tc.id WHERE t.id = ?').get(id);
  res.json(tool);
});

app.post('/api/tools', (req, res) => {
  const { category_id, name, slug, description, url, icon, featured, sort_order } = req.body;
  const stmt = db.prepare('INSERT INTO tools (category_id, name, slug, description, url, icon, featured, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
  const result = stmt.run(category_id, name, slug, description, url, icon, featured || 0, sort_order || 0);
  res.json({ id: result.lastInsertRowid, ...req.body });
});

app.put('/api/tools/:id', (req, res) => {
  const { id } = req.params;
  const { category_id, name, slug, description, url, icon, featured, sort_order } = req.body;
  const stmt = db.prepare('UPDATE tools SET category_id = ?, name = ?, slug = ?, description = ?, url = ?, icon = ?, featured = ?, sort_order = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
  stmt.run(category_id, name, slug, description, url, icon, featured || 0, sort_order || 0, id);
  res.json({ id, ...req.body });
});

app.delete('/api/tools/:id', (req, res) => {
  const { id } = req.params;
  db.prepare('DELETE FROM tools WHERE id = ?').run(id);
  res.json({ success: true });
});

app.get('/api/ad-slots', (req, res) => {
  const slots = db.prepare('SELECT * FROM ad_slots ORDER BY id').all();
  res.json(slots);
});

app.put('/api/ad-slots/:id', (req, res) => {
  const { id } = req.params;
  const { name, position, code, width, height, active } = req.body;
  const stmt = db.prepare('UPDATE ad_slots SET name = ?, position = ?, code = ?, width = ?, height = ?, active = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
  stmt.run(name, position, code, width, height, active, id);
  res.json({ id, ...req.body });
});

app.get('/api/article-categories', (req, res) => {
  const categories = db.prepare('SELECT * FROM article_categories ORDER BY sort_order').all();
  res.json(categories);
});

app.post('/api/article-categories', (req, res) => {
  const { name, slug, description, sort_order } = req.body;
  const stmt = db.prepare('INSERT INTO article_categories (name, slug, description, sort_order) VALUES (?, ?, ?, ?)');
  const result = stmt.run(name, slug, description, sort_order || 0);
  res.json({ id: result.lastInsertRowid, ...req.body });
});

app.put('/api/article-categories/:id', (req, res) => {
  const { id } = req.params;
  const { name, slug, description, sort_order } = req.body;
  const stmt = db.prepare('UPDATE article_categories SET name = ?, slug = ?, description = ?, sort_order = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
  stmt.run(name, slug, description, sort_order || 0, id);
  res.json({ id, ...req.body });
});

app.delete('/api/article-categories/:id', (req, res) => {
  const { id } = req.params;
  db.prepare('DELETE FROM article_categories WHERE id = ?').run(id);
  res.json({ success: true });
});

app.get('/api/articles', (req, res) => {
  const { category_id, featured } = req.query;
  let query = 'SELECT a.*, ac.name as category_name FROM articles a LEFT JOIN article_categories ac ON a.category_id = ac.id WHERE a.published = 1';
  const params: any[] = [];
  
  if (category_id) {
    query += ' AND a.category_id = ?';
    params.push(category_id);
  }
  if (featured) {
    query += ' AND a.featured = ?';
    params.push(featured);
  }
  
  query += ' ORDER BY a.featured DESC, a.created_at DESC';
  const articles = db.prepare(query).all(...params);
  res.json(articles);
});

app.get('/api/articles/:id', (req, res) => {
  const { id } = req.params;
  const article = db.prepare('SELECT a.*, ac.name as category_name FROM articles a LEFT JOIN article_categories ac ON a.category_id = ac.id WHERE a.id = ?').get(id);
  if (article) {
    db.prepare('UPDATE articles SET view_count = view_count + 1 WHERE id = ?').run(id);
  }
  res.json(article);
});

app.post('/api/articles', (req, res) => {
  const { category_id, title, slug, summary, content, cover_image, author, featured, published } = req.body;
  const stmt = db.prepare('INSERT INTO articles (category_id, title, slug, summary, content, cover_image, author, featured, published) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)');
  const result = stmt.run(category_id, title, slug, summary, content, cover_image, author || 'Admin', featured || 0, published ?? 1);
  res.json({ id: result.lastInsertRowid, ...req.body });
});

app.put('/api/articles/:id', (req, res) => {
  const { id } = req.params;
  const { category_id, title, slug, summary, content, cover_image, author, featured, published } = req.body;
  const stmt = db.prepare('UPDATE articles SET category_id = ?, title = ?, slug = ?, summary = ?, content = ?, cover_image = ?, author = ?, featured = ?, published = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?');
  stmt.run(category_id, title, slug, summary, content, cover_image, author, featured || 0, published ?? 1, id);
  res.json({ id, ...req.body });
});

app.delete('/api/articles/:id', (req, res) => {
  const { id } = req.params;
  db.prepare('DELETE FROM articles WHERE id = ?').run(id);
  res.json({ success: true });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`API server running on port ${PORT}`);
});
