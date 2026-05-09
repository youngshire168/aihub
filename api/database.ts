import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'database.sqlite');
const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS tool_categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    icon TEXT,
    description TEXT,
    sort_order INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS tools (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    url TEXT NOT NULL,
    icon TEXT,
    featured INTEGER DEFAULT 0,
    sort_order INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES tool_categories(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS ad_slots (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    position TEXT NOT NULL,
    code TEXT,
    width TEXT,
    height TEXT,
    active INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS article_categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    description TEXT,
    sort_order INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS articles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    category_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    summary TEXT,
    content TEXT,
    cover_image TEXT,
    author TEXT DEFAULT 'Admin',
    view_count INTEGER DEFAULT 0,
    featured INTEGER DEFAULT 0,
    published INTEGER DEFAULT 1,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES article_categories(id) ON DELETE CASCADE
  );
`);

const initData = () => {
  const categoryCount = db.prepare('SELECT COUNT(*) as count FROM tool_categories').get() as { count: number };
  
  if (categoryCount.count === 0) {
    const insertCategory = db.prepare('INSERT INTO tool_categories (name, slug, icon, description, sort_order) VALUES (?, ?, ?, ?, ?)');
    
    insertCategory.run('AI聊天', 'chat', 'MessageCircle', '与AI进行对话和交流的工具', 1);
    insertCategory.run('AI图像', 'image', 'Image', 'AI图像生成和处理工具', 2);
    insertCategory.run('AI写作', 'writing', 'PenTool', 'AI写作和内容创作工具', 3);
    insertCategory.run('AI视频', 'video', 'Video', 'AI视频生成和编辑工具', 4);
    insertCategory.run('AI音频', 'audio', 'Music', 'AI音频处理和生成工具', 5);
    insertCategory.run('AI代码', 'code', 'Code', 'AI编程和代码生成工具', 6);

    const insertTool = db.prepare('INSERT INTO tools (category_id, name, slug, description, url, icon, featured, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
    
    insertTool.run(1, 'ChatGPT', 'chatgpt', 'OpenAI开发的强大AI对话助手', 'https://chat.openai.com', 'https://api.dicebear.com/7.x/bottts/svg?seed=chatgpt', 1, 1);
    insertTool.run(1, 'Claude', 'claude', 'Anthropic开发的AI助手，擅长分析和创作', 'https://claude.ai', 'https://api.dicebear.com/7.x/bottts/svg?seed=claude', 1, 2);
    insertTool.run(1, '文心一言', 'wenxin', '百度推出的中文AI对话大模型', 'https://yiyan.baidu.com', 'https://api.dicebear.com/7.x/bottts/svg?seed=wenxin', 0, 3);
    insertTool.run(2, 'Midjourney', 'midjourney', '强大的AI图像生成工具', 'https://www.midjourney.com', 'https://api.dicebear.com/7.x/bottts/svg?seed=midjourney', 1, 1);
    insertTool.run(2, 'DALL-E', 'dall-e', 'OpenAI的AI图像生成系统', 'https://openai.com/dall-e-3', 'https://api.dicebear.com/7.x/bottts/svg?seed=dalle', 0, 2);
    insertTool.run(3, 'Jasper', 'jasper', '专业的AI写作助手', 'https://www.jasper.ai', 'https://api.dicebear.com/7.x/bottts/svg?seed=jasper', 0, 1);
    insertTool.run(4, 'Runway', 'runway', 'AI视频生成和编辑平台', 'https://runwayml.com', 'https://api.dicebear.com/7.x/bottts/svg?seed=runway', 0, 1);
    insertTool.run(5, 'Murf', 'murf', 'AI语音合成和配音工具', 'https://murf.ai', 'https://api.dicebear.com/7.x/bottts/svg?seed=murf', 0, 1);
    insertTool.run(6, 'GitHub Copilot', 'copilot', 'AI代码助手，提升编程效率', 'https://github.com/features/copilot', 'https://api.dicebear.com/7.x/bottts/svg?seed=copilot', 1, 1);

    const insertAdSlot = db.prepare('INSERT INTO ad_slots (name, position, code, width, height, active) VALUES (?, ?, ?, ?, ?, ?)');
    insertAdSlot.run('顶部横幅', 'header', '', '728', '90', 1);
    insertAdSlot.run('侧边栏广告', 'sidebar', '', '300', '250', 1);
    insertAdSlot.run('底部横幅', 'footer', '', '728', '90', 1);

    const insertArticleCategory = db.prepare('INSERT INTO article_categories (name, slug, description, sort_order) VALUES (?, ?, ?, ?)');
    insertArticleCategory.run('AI新闻', 'news', '最新的人工智能行业动态和资讯', 1);
    insertArticleCategory.run('技术交流', 'tech', 'AI技术讨论、教程和实践经验分享', 2);
    insertArticleCategory.run('疑难解答', 'qa', 'AI使用中的常见问题和解决方案', 3);

    const insertArticle = db.prepare('INSERT INTO articles (category_id, title, slug, summary, content, cover_image, featured, published) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
    
    insertArticle.run(1, 'OpenAI发布GPT-5，性能大幅提升', 'gpt5-release', 'OpenAI最新一代语言模型在多项测试中表现超越人类专家', '<p>OpenAI近日宣布推出其最新的大语言模型GPT-5，据悉该模型在推理能力、多模态理解和创造力方面都有了质的飞跃。</p><p>GPT-5在多项基准测试中表现优异，包括法律考试、医学诊断和编程任务等，展现出接近人类专家的水平。</p><p>该模型的发布被视为AI领域的重大突破，将为各行各业带来新的机遇和挑战。</p>', 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800', 1, 1);
    insertArticle.run(2, '如何利用AI提升内容创作效率', 'ai-content-creation', '分享使用AI工具进行高效内容创作的实用技巧和方法', '<p>在当今数字化时代，内容创作已经成为许多人的日常任务。AI工具的出现为我们提供了强大的辅助功能。</p><p>本文将介绍几种常用的AI内容创作工具，以及如何合理利用它们来提升创作效率。</p><p>无论是写作、图像设计还是视频制作，AI都能成为你的得力助手。</p>', 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800', 1, 1);
    insertArticle.run(3, 'ChatGPT常见问题解答', 'chatgpt-faq', '关于ChatGPT使用的常见问题和使用技巧', '<p>作为最受欢迎的AI对话工具之一，ChatGPT每天都在帮助数以百万计的用户解决问题。</p><p>本文整理了一些用户在使用过程中经常遇到的问题，并提供详细的解答和使用技巧。</p><p>无论你是新手还是老用户，都能从中获得有价值的信息。</p>', 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800', 0, 1);
  }
};

initData();

export default db;
