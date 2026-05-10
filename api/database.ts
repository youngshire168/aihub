import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'database.sqlite');
const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS admin_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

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
    summary TEXT,
    long_description TEXT,
    features TEXT,
    pros TEXT,
    cons TEXT,
    rating REAL DEFAULT 4.5,
    rating_count INTEGER DEFAULT 0,
    view_count INTEGER DEFAULT 0,
    official_website TEXT,
    twitter TEXT,
    github TEXT,
    discord TEXT,
    pricing TEXT,
    tags TEXT,
    images TEXT,
    screenshots TEXT,
    use_cases TEXT,
    tutorials TEXT,
    alternatives TEXT,
    seo_title TEXT,
    seo_description TEXT,
    seo_keywords TEXT,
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

  CREATE TABLE IF NOT EXISTS access_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    endpoint TEXT NOT NULL,
    method TEXT NOT NULL,
    status_code INTEGER NOT NULL,
    ip TEXT,
    user_agent TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS tool_view_logs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    tool_id INTEGER NOT NULL,
    ip TEXT,
    user_agent TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS site_settings (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    site_name TEXT NOT NULL DEFAULT 'AI导航',
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

const initData = () => {
  const userCount = db.prepare('SELECT COUNT(*) as count FROM admin_users').get() as { count: number };
  if (userCount.count === 0) {
    console.log('Initializing admin user...');
    const insertUser = db.prepare('INSERT INTO admin_users (username, password) VALUES (?, ?)');
    insertUser.run('admin', 'admin123');
  }

  const siteSettingsCount = db.prepare('SELECT COUNT(*) as count FROM site_settings').get() as { count: number };
  if (siteSettingsCount.count === 0) {
    console.log('Initializing site settings...');
    db.prepare('INSERT INTO site_settings (id, site_name) VALUES (1, ?)').run('AI导航');
  }

  const categoryCount = db.prepare('SELECT COUNT(*) as count FROM tool_categories').get() as { count: number };
  
  if (categoryCount.count === 0) {
    console.log('Initializing tool categories...');
    const insertCategory = db.prepare('INSERT INTO tool_categories (name, slug, icon, description, sort_order) VALUES (?, ?, ?, ?, ?)');
    
    insertCategory.run('对话 / LLM', 'llm', 'MessageCircle', '对话式AI与大语言模型', 1);
    insertCategory.run('图像生成', 'image', 'Image', 'AI图像生成与处理工具', 2);
    insertCategory.run('编程 / 开发', 'dev', 'Code', 'AI编程辅助与开发工具', 3);
    insertCategory.run('视频', 'video', 'Video', 'AI视频编辑与生成工具', 4);
    insertCategory.run('语音 / 音频', 'audio', 'Music', 'AI语音识别与音频处理', 5);
    insertCategory.run('办公 / 文档', 'office', 'FileText', 'AI办公与文档处理工具', 6);
    insertCategory.run('搜索 / 研究', 'search', 'Search', 'AI搜索与研究工具', 7);
    insertCategory.run('模型 / 开源', 'model', 'Brain', '开源模型与框架', 8);

    const insertTool = db.prepare('INSERT INTO tools (category_id, name, slug, description, url, icon, featured, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)');
    
    insertTool.run(1, 'ChatGPT', 'chatgpt', '对话、写作、分析与插件生态。', 'https://chat.openai.com', '', 1, 1);
    insertTool.run(1, 'Claude', 'claude', '长上下文对话与代码辅助。', 'https://claude.ai', '', 1, 2);
    insertTool.run(1, 'Gemini', 'gemini', 'Google 多模态大模型。', 'https://gemini.google.com', '', 1, 3);
    insertTool.run(2, 'Midjourney', 'midjourney', '高质量图文生图（Discord）。', 'https://www.midjourney.com', '', 1, 1);
    insertTool.run(2, 'DALL-E', 'dalle', 'OpenAI 图像生成。', 'https://openai.com/dall-e-3', '', 1, 2);
    insertTool.run(2, 'Stable Diffusion', 'stable-diffusion', '开源图像生成生态。', 'https://stability.ai', '', 1, 3);
    insertTool.run(3, 'Cursor', 'cursor', 'AI 原生代码编辑器。', 'https://cursor.sh', '', 1, 1);
    insertTool.run(3, 'GitHub Copilot', 'github-copilot', 'IDE 内代码补全与聊天。', 'https://github.com/features/copilot', '', 1, 2);
    insertTool.run(3, 'v0', 'v0', '从描述生成 UI 与组件。', 'https://v0.dev', '', 1, 3);
    insertTool.run(4, 'Runway', 'runway', '视频编辑与生成。', 'https://runwayml.com', '', 1, 1);
    insertTool.run(4, 'CapCut', 'capcut', '剪辑与部分 AI 功能。', 'https://www.capcut.com', '', 1, 2);
    insertTool.run(6, 'Notion AI', 'notion-ai', '文档与知识库内 AI。', 'https://www.notion.so/product/ai', '', 1, 1);
    insertTool.run(1, '文心一言', 'wenxin-yiyan', '百度文心一言大模型。', 'https://yiyan.baidu.com', '', 0, 4);
    insertTool.run(1, '豆包', 'doubao', '字节跳动AI助手。', 'https://www.doubao.com', '', 0, 5);
    insertTool.run(1, '通义千问', 'tongyi', '阿里云通义千问大模型。', 'https://tongyi.aliyun.com', '', 0, 6);
    insertTool.run(2, 'Stable Cascade', 'stable-cascade', 'Stability AI 新一代图像模型。', 'https://stability.ai/news/stable-cascade', '', 0, 4);
    insertTool.run(2, 'Playground AI', 'playground-ai', '免费AI图像生成工具。', 'https://playgroundai.com', '', 0, 5);
    insertTool.run(3, 'CodeLlama', 'code-llama', 'Meta开源代码大模型。', 'https://ai.meta.com/code-llama', '', 0, 4);
    insertTool.run(3, 'StarCoder', 'starcoder', 'HuggingFace开源代码模型。', 'https://huggingface.co/starcoder', '', 0, 5);
    insertTool.run(4, 'Pika', 'pika', 'AI视频生成工具。', 'https://pika.art', '', 0, 3);
    insertTool.run(4, 'Synthesia', 'synthesia', 'AI视频合成平台。', 'https://www.synthesia.io', '', 0, 4);
    insertTool.run(5, 'ElevenLabs', 'elevenlabs', 'AI语音合成工具。', 'https://elevenlabs.io', '', 0, 1);
    insertTool.run(5, 'Whisper', 'whisper', 'OpenAI语音识别模型。', 'https://openai.com/research/whisper', '', 0, 2);
    insertTool.run(6, 'Grammarly', 'grammarly', 'AI写作辅助工具。', 'https://www.grammarly.com', '', 0, 2);
    insertTool.run(6, 'QuillBot', 'quillbot', 'AI改写与总结工具。', 'https://www.quillbot.com', '', 0, 3);
    insertTool.run(7, 'Perplexity', 'perplexity', 'AI搜索引擎。', 'https://www.perplexity.ai', '', 0, 1);
    insertTool.run(7, 'You.com', 'you-com', 'AI驱动的搜索引擎。', 'https://you.com', '', 0, 2);
    insertTool.run(8, 'Llama 3', 'llama-3', 'Meta开源大语言模型。', 'https://ai.meta.com/llama', '', 0, 1);
    insertTool.run(8, 'Mistral', 'mistral', 'Mistral AI开源模型。', 'https://mistral.ai', '', 0, 2);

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
    insertArticle.run(1, 'Midjourney推出全新V6版本', 'midjourney-v6', 'Midjourney V6带来更强大的图像生成能力和更好的文字理解', '<p>Midjourney近日发布了备受期待的V6版本，新版本在图像质量、文字理解和生成控制方面都有显著提升。</p><p>新功能包括更好的文本渲染、改进的构图控制和更多的创作自由度。用户可以期待更精确地实现自己的创意想法。</p>', 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800', 1, 1);
    insertArticle.run(2, 'AI编程助手使用指南', 'ai-coding-guide', '如何有效使用AI编程工具提升开发效率', '<p>AI编程助手正在改变软件开发的方式。本文将介绍如何充分利用这些工具来提升你的编程效率。</p><p>从代码补全到代码生成，从调试到文档生成，AI可以在开发的各个阶段提供帮助。</p>', 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800', 0, 1);
    insertArticle.run(1, 'AI视频生成技术取得新突破', 'ai-video-breakthrough', 'Pika和Runway等工具正在推动AI视频生成的边界', '<p>AI视频生成领域近期取得了令人瞩目的进展，多款工具相继发布新功能。</p><p>从文本生成视频到视频风格转换，AI正在重新定义视频创作的可能性。</p>', 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800', 0, 1);
  }
};

initData();

export default db;
