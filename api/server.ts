import express from 'express';
import cors from 'cors';
import db from './database';

const app = express();
app.use(cors());
app.use(express.json());

function addColumnIfNotExists(table: string, column: string, definition: string) {
  try {
    const result = db.prepare(`PRAGMA table_info(${table})`).all() as Array<{name: string}>;
    const columns = result.map(col => col.name);
    if (!columns.includes(column)) {
      db.prepare(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`).run();
    }
  } catch {}
}

addColumnIfNotExists('tools', 'slug', 'TEXT');
addColumnIfNotExists('tools', 'summary', 'TEXT');
addColumnIfNotExists('tools', 'long_description', 'TEXT');
addColumnIfNotExists('tools', 'features', 'TEXT');
addColumnIfNotExists('tools', 'pros', 'TEXT');
addColumnIfNotExists('tools', 'cons', 'TEXT');
addColumnIfNotExists('tools', 'official_website', 'TEXT');
addColumnIfNotExists('tools', 'twitter', 'TEXT');
addColumnIfNotExists('tools', 'github', 'TEXT');
addColumnIfNotExists('tools', 'discord', 'TEXT');
addColumnIfNotExists('tools', 'pricing', 'TEXT');
addColumnIfNotExists('tools', 'tags', 'TEXT');
addColumnIfNotExists('tools', 'images', 'TEXT');
addColumnIfNotExists('tools', 'screenshots', 'TEXT');
addColumnIfNotExists('tools', 'use_cases', 'TEXT');
addColumnIfNotExists('tools', 'tutorials', 'TEXT');
addColumnIfNotExists('tools', 'alternatives', 'TEXT');
addColumnIfNotExists('tools', 'seo_title', 'TEXT');
addColumnIfNotExists('tools', 'seo_description', 'TEXT');
addColumnIfNotExists('tools', 'seo_keywords', 'TEXT');
addColumnIfNotExists('tools', 'featured', 'INTEGER DEFAULT 0');
addColumnIfNotExists('tools', 'sort_order', 'INTEGER DEFAULT 0');

addColumnIfNotExists('ad_slots', 'width', 'TEXT');
addColumnIfNotExists('ad_slots', 'height', 'TEXT');
addColumnIfNotExists('ad_slots', 'active', 'INTEGER DEFAULT 1');

addColumnIfNotExists('tools', 'view_count', 'INTEGER DEFAULT 0');
addColumnIfNotExists('tools', 'rating', 'REAL DEFAULT 4.5');
addColumnIfNotExists('tools', 'rating_count', 'INTEGER DEFAULT 0');

addColumnIfNotExists('articles', 'view_count', 'INTEGER DEFAULT 0');
addColumnIfNotExists('articles', 'featured', 'INTEGER DEFAULT 0');
addColumnIfNotExists('articles', 'slug', 'TEXT');
addColumnIfNotExists('articles', 'cover_image', 'TEXT');
addColumnIfNotExists('articles', 'author', 'TEXT DEFAULT "Admin"');

addColumnIfNotExists('tool_categories', 'slug', 'TEXT UNIQUE');
addColumnIfNotExists('tool_categories', 'icon', 'TEXT');
addColumnIfNotExists('tool_categories', 'description', 'TEXT');
addColumnIfNotExists('tool_categories', 'sort_order', 'INTEGER DEFAULT 0');

addColumnIfNotExists('article_categories', 'slug', 'TEXT UNIQUE');
addColumnIfNotExists('article_categories', 'description', 'TEXT');
addColumnIfNotExists('article_categories', 'sort_order', 'INTEGER DEFAULT 0');

app.use((req, res, next) => {
  try {
    db.prepare(`
      INSERT INTO access_logs (endpoint, method, status_code, ip, user_agent)
      VALUES (?, ?, ?, ?, ?)
    `).run(req.path, req.method, 200, req.ip, req.headers['user-agent']);
  } catch {}
  next();
});

interface CaptchaStore {
  [key: string]: {
    answer: number;
    createdAt: number;
  };
}

const captchaStore: CaptchaStore = {};

const CAPTCHA_TIMEOUT = 5 * 60 * 1000;

app.get('/api/captcha', (req, res) => {
  const id = Math.random().toString(36).substring(2, 8);
  const num1 = Math.floor(Math.random() * 10) + 1;
  const num2 = Math.floor(Math.random() * 10) + 1;
  const operators = ['+', '-', '×'];
  const operator = operators[Math.floor(Math.random() * operators.length)];
  
  let answer: number;
  let question: string;
  
  if (operator === '+') {
    answer = num1 + num2;
    question = `${num1} + ${num2} = ?`;
  } else if (operator === '-') {
    const max = Math.max(num1, num2);
    const min = Math.min(num1, num2);
    answer = max - min;
    question = `${max} - ${min} = ?`;
  } else {
    answer = num1 * num2;
    question = `${num1} × ${num2} = ?`;
  }
  
  captchaStore[id] = {
    answer,
    createdAt: Date.now()
  };
  
  Object.keys(captchaStore).forEach(key => {
    if (Date.now() - captchaStore[key].createdAt > CAPTCHA_TIMEOUT) {
      delete captchaStore[key];
    }
  });
  
  res.json({
    id,
    question
  });
});

app.post('/api/captcha/verify', (req, res) => {
  const { id, answer } = req.body;
  
  if (!id || !answer) {
    return res.json({ valid: false, error: '请输入验证码' });
  }
  
  const stored = captchaStore[id];
  if (!stored) {
    return res.json({ valid: false, error: '验证码已过期，请刷新' });
  }
  
  if (Date.now() - stored.createdAt > CAPTCHA_TIMEOUT) {
    delete captchaStore[id];
    return res.json({ valid: false, error: '验证码已过期，请刷新' });
  }
  
  const userAnswer = parseInt(answer, 10);
  if (userAnswer === stored.answer) {
    delete captchaStore[id];
    res.json({ valid: true });
  } else {
    res.json({ valid: false, error: '验证码错误' });
  }
});

app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  
  if (!username || !password) {
    return res.json({ success: false, error: '请输入用户名和密码' });
  }
  
  const user = db.prepare('SELECT * FROM admin_users WHERE username = ?').get(username) as {password?: string} | undefined;
  
  if (!user) {
    return res.json({ success: false, error: '用户名不存在' });
  }
  
  if (user.password !== password) {
    return res.json({ success: false, error: '密码错误' });
  }
  
  res.json({ success: true, message: '登录成功' });
});

app.post('/api/admin/change-password', (req, res) => {
  const { oldPassword, newPassword } = req.body;
  
  if (!oldPassword || !newPassword) {
    return res.json({ success: false, error: '请填写所有字段' });
  }
  
  if (newPassword.length < 6) {
    return res.json({ success: false, error: '密码长度至少为6位' });
  }
  
  const user = db.prepare('SELECT * FROM admin_users WHERE username = ?').get('admin') as {password?: string} | undefined;
  
  if (!user) {
    return res.json({ success: false, error: '用户不存在' });
  }
  
  if (user.password !== oldPassword) {
    return res.json({ success: false, error: '当前密码错误' });
  }
  
  db.prepare('UPDATE admin_users SET password = ?, updated_at = CURRENT_TIMESTAMP WHERE username = ?').run(newPassword, 'admin');
  
  res.json({ success: true, message: '密码修改成功' });
});

app.get('/api/tool-categories', (req, res) => {
  try {
    const categories = db.prepare('SELECT * FROM tool_categories ORDER BY sort_order, id').all();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: '获取分类失败' });
  }
});

app.get('/api/tools', (req, res) => {
  try {
    const { category_id } = req.query;
    let tools;
    
    if (category_id) {
      tools = db.prepare(`
        SELECT t.*, tc.name as category_name 
        FROM tools t 
        LEFT JOIN tool_categories tc ON t.category_id = tc.id 
        WHERE t.category_id = ?
        ORDER BY t.featured DESC, t.sort_order, t.id
      `).all(category_id);
    } else {
      tools = db.prepare(`
        SELECT t.*, tc.name as category_name 
        FROM tools t 
        LEFT JOIN tool_categories tc ON t.category_id = tc.id 
        ORDER BY t.featured DESC, t.sort_order, t.id
      `).all();
    }
    
    res.json(tools);
  } catch (error) {
    res.status(500).json({ error: '获取工具列表失败' });
  }
});

app.get('/api/tools/:id', (req, res) => {
  try {
    const tool = db.prepare(`
      SELECT t.*, tc.name as category_name 
      FROM tools t 
      LEFT JOIN tool_categories tc ON t.category_id = tc.id 
      WHERE t.id = ?
    `).get(req.params.id);
    
    if (tool) {
      res.json(tool);
    } else {
      res.status(404).json({ error: '工具不存在' });
    }
  } catch (error) {
    res.status(500).json({ error: '获取工具详情失败' });
  }
});

app.post('/api/tools', (req, res) => {
  try {
    const {
      name, description, url, icon, category_id, featured = 0, sort_order = 0,
      summary, long_description, features, pros, cons, official_website,
      twitter, github, discord, pricing, tags, images, screenshots,
      use_cases, tutorials, alternatives, seo_title, seo_description, seo_keywords
    } = req.body;
    
    if (!name || !url || !category_id) {
      return res.status(400).json({ error: '名称、URL和分类是必填项' });
    }
    
    let validCategoryId = category_id;
    const categoryExists = db.prepare('SELECT id FROM tool_categories WHERE id = ?').get(category_id);
    if (!categoryExists) {
      const defaultCategory = db.prepare('SELECT id FROM tool_categories ORDER BY id LIMIT 1').get() as {id?: number} | undefined;
      if (defaultCategory) {
        validCategoryId = defaultCategory.id;
      } else {
        return res.status(400).json({ error: '请先添加工具分类' });
      }
    }
    
    const slug = name.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-').replace(/(^-|-$)/g, '');
    
    const result = db.prepare(`
      INSERT INTO tools (
        name, slug, description, url, icon, category_id, featured, sort_order,
        summary, long_description, features, pros, cons, official_website,
        twitter, github, discord, pricing, tags, images, screenshots,
        use_cases, tutorials, alternatives, seo_title, seo_description, seo_keywords
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      name, slug, description || '', url, icon || '', validCategoryId, featured, sort_order,
      summary || '', long_description || '', features || '', pros || '', cons || '', official_website || '',
      twitter || '', github || '', discord || '', pricing || '', tags || '', images || '', screenshots || '',
      use_cases || '', tutorials || '', alternatives || '', seo_title || '', seo_description || '', seo_keywords || ''
    );
    
    res.json({ success: true, id: result.lastInsertRowid });
  } catch (error) {
    console.error('Error creating tool:', error);
    res.status(500).json({ error: '创建工具失败' });
  }
});

app.put('/api/tools/:id', (req, res) => {
  try {
    const { id } = req.params;
    const {
      name, description, url, icon, category_id, featured, sort_order,
      summary, long_description, features, pros, cons, official_website,
      twitter, github, discord, pricing, tags, images, screenshots,
      use_cases, tutorials, alternatives, seo_title, seo_description, seo_keywords
    } = req.body;
    
    if (!name || !url || !category_id) {
      return res.status(400).json({ error: '名称、URL和分类是必填项' });
    }
    
    const slug = name.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-').replace(/(^-|-$)/g, '');
    
    db.prepare(`
      UPDATE tools SET
        name = ?, slug = ?, description = ?, url = ?, icon = ?, category_id = ?,
        featured = ?, sort_order = ?, summary = ?, long_description = ?,
        features = ?, pros = ?, cons = ?, official_website = ?,
        twitter = ?, github = ?, discord = ?, pricing = ?, tags = ?,
        images = ?, screenshots = ?, use_cases = ?, tutorials = ?,
        alternatives = ?, seo_title = ?, seo_description = ?, seo_keywords = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(
      name, slug, description, url, icon || '', category_id,
      featured ?? 0, sort_order ?? 0, summary || '', long_description || '',
      features || '', pros || '', cons || '', official_website || '',
      twitter || '', github || '', discord || '', pricing || '', tags || '',
      images || '', screenshots || '', use_cases || '', tutorials || '',
      alternatives || '', seo_title || '', seo_description || '', seo_keywords || '',
      id
    );
    
    res.json({ success: true });
  } catch (error) {
    console.error('Error updating tool:', error);
    res.status(500).json({ error: '更新工具失败' });
  }
});

app.delete('/api/tools/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM tools WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: '删除工具失败' });
  }
});

app.put('/api/tools/:id/view', (req, res) => {
  const { id } = req.params;
  const ip = req.ip || req.socket.remoteAddress;
  const userAgent = req.headers['user-agent'];
  
  db.prepare('UPDATE tools SET view_count = COALESCE(view_count, 0) + 1 WHERE id = ?').run(id);
  db.prepare('INSERT INTO tool_view_logs (tool_id, ip, user_agent) VALUES (?, ?, ?)').run(id, ip, userAgent);
  
  res.json({ success: true });
});

app.get('/api/ad-slots', (req, res) => {
  try {
    const adSlots = db.prepare('SELECT * FROM ad_slots ORDER BY id').all();
    res.json(adSlots);
  } catch (error) {
    res.status(500).json({ error: '获取广告位失败' });
  }
});

app.post('/api/ad-slots', (req, res) => {
  try {
    const { name, position, code, width, height, active = 1 } = req.body;
    
    if (!name || !position) {
      return res.status(400).json({ error: '名称和位置是必填项' });
    }
    
    const result = db.prepare(`
      INSERT INTO ad_slots (name, position, code, width, height, active)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(name, position, code || '', width || '', height || '', active);
    
    res.json({ success: true, id: result.lastInsertRowid });
  } catch (error) {
    res.status(500).json({ error: '创建广告位失败' });
  }
});

app.put('/api/ad-slots/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { name, position, code, width, height, active } = req.body;
    
    db.prepare(`
      UPDATE ad_slots SET
        name = ?, position = ?, code = ?, width = ?, height = ?, active = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(name, position, code || '', width || '', height || '', active ?? 1, id);
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: '更新广告位失败' });
  }
});

app.delete('/api/ad-slots/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM ad_slots WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: '删除广告位失败' });
  }
});

app.get('/api/article-categories', (req, res) => {
  try {
    const categories = db.prepare('SELECT * FROM article_categories ORDER BY sort_order, id').all();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: '获取分类失败' });
  }
});

app.post('/api/article-categories', (req, res) => {
  try {
    const { name, description, sort_order = 0 } = req.body;
    
    if (!name) {
      return res.status(400).json({ error: '分类名称是必填项' });
    }
    
    const slug = name.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-').replace(/(^-|-$)/g, '');
    
    const result = db.prepare(`
      INSERT INTO article_categories (name, slug, description, sort_order)
      VALUES (?, ?, ?, ?)
    `).run(name, slug, description || '', sort_order);
    
    res.json({ success: true, id: result.lastInsertRowid });
  } catch (error) {
    res.status(500).json({ error: '创建分类失败' });
  }
});

app.put('/api/article-categories/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, sort_order } = req.body;
    
    const slug = name.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-').replace(/(^-|-$)/g, '');
    
    db.prepare(`
      UPDATE article_categories SET
        name = ?, slug = ?, description = ?, sort_order = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(name, slug, description || '', sort_order ?? 0, id);
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: '更新分类失败' });
  }
});

app.delete('/api/article-categories/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM article_categories WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: '删除分类失败' });
  }
});

app.get('/api/articles', (req, res) => {
  try {
    const { category_id } = req.query;
    let articles;
    
    if (category_id) {
      articles = db.prepare(`
        SELECT a.*, ac.name as category_name 
        FROM articles a 
        LEFT JOIN article_categories ac ON a.category_id = ac.id 
        WHERE a.category_id = ? AND a.published = 1
        ORDER BY a.featured DESC, a.created_at DESC
      `).all(category_id);
    } else {
      articles = db.prepare(`
        SELECT a.*, ac.name as category_name 
        FROM articles a 
        LEFT JOIN article_categories ac ON a.category_id = ac.id 
        WHERE a.published = 1
        ORDER BY a.featured DESC, a.created_at DESC
      `).all();
    }
    
    res.json(articles);
  } catch (error) {
    res.status(500).json({ error: '获取文章列表失败' });
  }
});

app.get('/api/articles/:id', (req, res) => {
  try {
    const article = db.prepare(`
      SELECT a.*, ac.name as category_name 
      FROM articles a 
      LEFT JOIN article_categories ac ON a.category_id = ac.id 
      WHERE a.id = ?
    `).get(req.params.id);
    
    if (article) {
      res.json(article);
    } else {
      res.status(404).json({ error: '文章不存在' });
    }
  } catch (error) {
    res.status(500).json({ error: '获取文章详情失败' });
  }
});

app.post('/api/articles', (req, res) => {
  try {
    const {
      title, summary, content, category_id, cover_image,
      author = 'Admin', featured = 0, published = 1
    } = req.body;
    
    if (!title || !content || !category_id) {
      return res.status(400).json({ error: '标题、内容和分类是必填项' });
    }
    
    const slug = title.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-').replace(/(^-|-$)/g, '');
    
    const result = db.prepare(`
      INSERT INTO articles (title, slug, summary, content, category_id, cover_image, author, featured, published)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(title, slug, summary || '', content, category_id, cover_image || '', author, featured, published);
    
    res.json({ success: true, id: result.lastInsertRowid });
  } catch (error) {
    res.status(500).json({ error: '创建文章失败' });
  }
});

app.put('/api/articles/:id', (req, res) => {
  try {
    const { id } = req.params;
    const {
      title, summary, content, category_id, cover_image,
      author, featured, published
    } = req.body;
    
    const slug = title.toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]+/g, '-').replace(/(^-|-$)/g, '');
    
    db.prepare(`
      UPDATE articles SET
        title = ?, slug = ?, summary = ?, content = ?, category_id = ?,
        cover_image = ?, author = ?, featured = ?, published = ?,
        updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(title, slug, summary || '', content, category_id, cover_image || '', author || 'Admin', featured ?? 0, published ?? 1, id);
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: '更新文章失败' });
  }
});

app.delete('/api/articles/:id', (req, res) => {
  try {
    db.prepare('DELETE FROM articles WHERE id = ?').run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: '删除文章失败' });
  }
});

app.get('/api/articles/search', (req, res) => {
  const { keyword, limit = 20 } = req.query;
  
  if (!keyword) {
    return res.json([]);
  }
  
  const searchPattern = `%${keyword}%`;
  const articles = db.prepare(`
    SELECT a.*, ac.name as category_name 
    FROM articles a 
    LEFT JOIN article_categories ac ON a.category_id = ac.id 
    WHERE a.published = 1 
    AND (a.title LIKE ? OR a.summary LIKE ? OR a.content LIKE ?)
    ORDER BY a.created_at DESC
    LIMIT ?
  `).all(searchPattern, searchPattern, searchPattern, parseInt(String(limit)));
  
  res.json(articles);
});

app.get('/api/seo/home', (req, res) => {
  try {
    const seo = db.prepare('SELECT * FROM seo_settings WHERE page = ?').get('home');
    if (seo) {
      res.json(seo);
    } else {
      res.json({
        page: 'home',
        title: '',
        keywords: '',
        description: ''
      });
    }
  } catch (error) {
    res.status(500).json({ error: '获取SEO设置失败' });
  }
});

app.put('/api/seo/home', (req, res) => {
  try {
    const { title, keywords, description } = req.body;
    
    const existing = db.prepare('SELECT * FROM seo_settings WHERE page = ?').get('home');
    
    if (existing) {
      db.prepare(`
        UPDATE seo_settings SET
          title = ?, keywords = ?, description = ?,
          updated_at = CURRENT_TIMESTAMP
        WHERE page = ?
      `).run(title, keywords, description, 'home');
    } else {
      db.prepare(`
        INSERT INTO seo_settings (page, title, keywords, description)
        VALUES (?, ?, ?, ?)
      `).run('home', title, keywords, description);
    }
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: '保存SEO设置失败' });
  }
});

app.get('/api/access-stats', (req, res) => {
  try {
    const totalRequests = (db.prepare('SELECT COUNT(*) as count FROM access_logs').get() as {count: number}).count;
    
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayRequests = (db.prepare(`
      SELECT COUNT(*) as count FROM access_logs WHERE created_at >= ?
    `).get(todayStart.toISOString()) as {count: number}).count;
    
    const yesterdayStart = new Date(todayStart);
    yesterdayStart.setDate(yesterdayStart.getDate() - 1);
    const yesterdayRequests = (db.prepare(`
      SELECT COUNT(*) as count FROM access_logs 
      WHERE created_at >= ? AND created_at < ?
    `).get(yesterdayStart.toISOString(), todayStart.toISOString()) as {count: number}).count;
    
    const topEndpoints = db.prepare(`
      SELECT endpoint, COUNT(*) as count FROM access_logs 
      GROUP BY endpoint ORDER BY count DESC LIMIT 10
    `).all();
    
    const statusCodes = db.prepare(`
      SELECT status_code, COUNT(*) as count FROM access_logs 
      GROUP BY status_code ORDER BY status_code
    `).all();
    
    res.json({
      totalRequests,
      todayRequests,
      yesterdayRequests,
      topEndpoints,
      hourlyData: [],
      statusCodes,
    });
  } catch (error) {
    console.error('Failed to fetch access stats:', error);
    res.status(500).json({ error: '获取统计数据失败' });
  }
});

app.get('/api/tool-view-stats', (req, res) => {
  try {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayViews = (db.prepare(`
      SELECT COUNT(*) as count FROM tool_view_logs WHERE created_at >= ?
    `).get(todayStart.toISOString()) as {count: number}).count;
    
    const yesterdayStart = new Date(todayStart);
    yesterdayStart.setDate(yesterdayStart.getDate() - 1);
    const yesterdayViews = (db.prepare(`
      SELECT COUNT(*) as count FROM tool_view_logs 
      WHERE created_at >= ? AND created_at < ?
    `).get(yesterdayStart.toISOString(), todayStart.toISOString()) as {count: number}).count;
    
    const totalViews = (db.prepare('SELECT COUNT(*) as count FROM tool_view_logs').get() as {count: number}).count;
    
    const topTools = db.prepare(`
      SELECT tool_id, COUNT(*) as count, t.name 
      FROM tool_view_logs tvl 
      LEFT JOIN tools t ON tvl.tool_id = t.id 
      GROUP BY tool_id 
      ORDER BY count DESC 
      LIMIT 10
    `).all();
    
    res.json({
      totalViews,
      todayViews,
      yesterdayViews,
      topTools,
    });
  } catch (error) {
    console.error('Failed to fetch tool view stats:', error);
    res.status(500).json({ error: '获取工具预览统计失败' });
  }
});

app.post('/api/discover-tools', (req, res) => {
  try {
    const { query } = req.body;
    
    if (!query || !query.trim()) {
      return res.status(400).json({ error: '请输入搜索关键词' });
    }
    
    const searchQuery = `%${query.toLowerCase()}%`;
    
    const tools = db.prepare(`
      SELECT t.*, tc.name as category_name 
      FROM tools t 
      LEFT JOIN tool_categories tc ON t.category_id = tc.id 
      WHERE 
        LOWER(t.name) LIKE ? OR 
        LOWER(t.description) LIKE ? OR 
        LOWER(t.tags) LIKE ? OR 
        LOWER(tc.name) LIKE ?
      ORDER BY t.featured DESC, t.sort_order, t.id
    `).all(searchQuery, searchQuery, searchQuery, searchQuery);
    
    const result = tools.map((tool: any) => ({
      id: tool.id,
      name: tool.name,
      description: tool.description || '暂无描述',
      url: tool.url,
      icon: tool.icon || '',
      category: tool.category_name || '',
    }));
    
    res.json(result);
  } catch (error) {
    console.error('Failed to discover tools:', error);
    res.status(500).json({ error: '搜索工具失败' });
  }
});

app.get('/api/site-name', (req, res) => {
  try {
    const siteSettings = db.prepare('SELECT site_name FROM site_settings WHERE id = 1').get() as {site_name: string} | undefined;
    res.json({ site_name: siteSettings?.site_name || 'AI导航' });
  } catch (error) {
    console.error('Failed to fetch site name:', error);
    res.status(500).json({ error: '获取网站名称失败' });
  }
});

app.put('/api/site-name', (req, res) => {
  try {
    const { site_name } = req.body;
    
    if (!site_name || site_name.trim() === '') {
      return res.status(400).json({ error: '网站名称不能为空' });
    }
    
    db.prepare('UPDATE site_settings SET site_name = ?, updated_at = CURRENT_TIMESTAMP WHERE id = 1').run(site_name.trim());
    res.json({ success: true, site_name: site_name.trim() });
  } catch (error) {
    console.error('Failed to update site name:', error);
    res.status(500).json({ error: '更新网站名称失败' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`API server running on port ${PORT}`);
});
