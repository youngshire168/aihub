import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'database.sqlite');
const db = new Database(dbPath);

console.log('开始数据迁移...');

// 清空现有数据
console.log('清空现有数据...');
db.prepare('DELETE FROM tool_view_logs').run();
db.prepare('DELETE FROM tools').run();
db.prepare('DELETE FROM tool_categories').run();

// 新的分类数据
const categories = [
  { name: 'AI聊天助手', slug: 'chat', icon: 'MessageCircle', description: '智能对话与AI助手工具', sort_order: 1 },
  { name: 'AI写作工具', slug: 'writing', icon: 'FileText', description: 'AI写作、内容创作与文案工具', sort_order: 2 },
  { name: 'AI图像工具', slug: 'image', icon: 'Image', description: 'AI图像生成、编辑与设计工具', sort_order: 3 },
  { name: 'AI视频工具', slug: 'video', icon: 'Video', description: 'AI视频创作、编辑与生成工具', sort_order: 4 },
  { name: 'AI音频工具', slug: 'audio', icon: 'Music', description: 'AI语音合成、识别与音频处理', sort_order: 5 },
  { name: 'AI编程工具', slug: 'dev', icon: 'Code', description: 'AI编程辅助与开发工具', sort_order: 6 },
  { name: 'AI设计工具', slug: 'design', icon: 'Palette', description: 'AI设计、UI与创意工具', sort_order: 7 },
  { name: 'AI办公工具', slug: 'office', icon: 'Briefcase', description: 'AI办公、文档与效率工具', sort_order: 8 },
  { name: 'AI搜索引擎', slug: 'search', icon: 'Search', description: 'AI搜索与知识问答工具', sort_order: 9 },
  { name: 'AI智能体', slug: 'agent', icon: 'Bot', description: 'AI智能体与自动化应用', sort_order: 10 },
  { name: 'AI开发平台', slug: 'platform', icon: 'Cpu', description: 'AI开发框架与平台', sort_order: 11 },
  { name: 'AI学习网站', slug: 'learning', icon: 'GraduationCap', description: 'AI学习资源与教程网站', sort_order: 12 },
];

// 插入分类
console.log('插入分类数据...');
const insertCategory = db.prepare('INSERT INTO tool_categories (name, slug, icon, description, sort_order) VALUES (?, ?, ?, ?, ?)');
const categoryIds: { [key: string]: number } = {};

categories.forEach(cat => {
  const result = insertCategory.run(cat.name, cat.slug, cat.icon, cat.description, cat.sort_order);
  categoryIds[cat.slug] = Number(result.lastInsertRowid);
});

// 新的工具数据
const tools = [
  // AI聊天助手
  { category: 'chat', name: '豆包', slug: 'doubao', description: '智能对话助手，办公创作全能！', url: 'https://www.doubao.com', featured: 1, sort_order: 1 },
  { category: 'chat', name: 'ChatGPT', slug: 'chatgpt', description: 'OpenAI 最强大的对话AI', url: 'https://chat.openai.com', featured: 1, sort_order: 2 },
  { category: 'chat', name: 'Claude', slug: 'claude', description: 'Anthropic 长上下文AI助手', url: 'https://claude.ai', featured: 1, sort_order: 3 },
  { category: 'chat', name: '文心一言', slug: 'wenxin', description: '百度文心大模型', url: 'https://yiyan.baidu.com', featured: 1, sort_order: 4 },
  { category: 'chat', name: '通义千问', slug: 'tongyi', description: '阿里云通义大模型', url: 'https://tongyi.aliyun.com', featured: 1, sort_order: 5 },
  { category: 'chat', name: 'Gemini', slug: 'gemini', description: 'Google 多模态AI', url: 'https://gemini.google.com', featured: 0, sort_order: 6 },
  { category: 'chat', name: '智谱AI', slug: 'zhipu', description: '智谱AI大模型平台', url: 'https://chatglm.cn', featured: 0, sort_order: 7 },
  { category: 'chat', name: 'Kimi', slug: 'kimi', description: '月之暗面超长上下文', url: 'https://kimi.moonshot.cn', featured: 0, sort_order: 8 },
  
  // AI写作工具
  { category: 'writing', name: '蛙蛙写作', slug: 'wawa-writing', description: 'AI小说和内容创作工具', url: 'https://ai-bot.cn/tools/wawa-writing', featured: 1, sort_order: 1 },
  { category: 'writing', name: '讯飞绘文', slug: 'xunfei-writing', description: '免费AI写作工具，5分钟生成一篇原创稿！', url: 'https://ai-bot.cn/tools/xunfei-huiwen', featured: 1, sort_order: 2 },
  { category: 'writing', name: '秘塔写作猫', slug: 'mita', description: 'AI写作、改写与纠错', url: 'https://xiezuocat.com', featured: 1, sort_order: 3 },
  { category: 'writing', name: 'Notion AI', slug: 'notion-ai', description: 'Notion 内置AI写作功能', url: 'https://www.notion.so', featured: 1, sort_order: 4 },
  { category: 'writing', name: 'Jasper', slug: 'jasper', description: '专业AI营销文案工具', url: 'https://www.jasper.ai', featured: 0, sort_order: 5 },
  { category: 'writing', name: 'Grammarly', slug: 'grammarly', description: 'AI语法检查与写作辅助', url: 'https://www.grammarly.com', featured: 0, sort_order: 6 },
  
  // AI图像工具
  { category: 'image', name: '堆友AI', slug: 'duiyou', description: '全能AI绘画和视频创作神器', url: 'https://ai-bot.cn/tools/duiyou', featured: 1, sort_order: 1 },
  { category: 'image', name: '美图设计室', slug: 'meitu', description: 'AI图像创作和设计平台', url: 'https://ai-bot.cn/tools/meitu', featured: 1, sort_order: 2 },
  { category: 'image', name: '绘蛙AI', slug: 'huiwa', description: 'AI 电商营销工具，免费生成商品图', url: 'https://ai-bot.cn/tools/huiwa', featured: 1, sort_order: 3 },
  { category: 'image', name: '星流AI', slug: 'xingliu', description: '一站式 AI 设计与创作工具', url: 'https://ai-bot.cn/tools/xingliu', featured: 1, sort_order: 4 },
  { category: 'image', name: 'Midjourney', slug: 'midjourney', description: '高质量AI图像生成', url: 'https://www.midjourney.com', featured: 1, sort_order: 5 },
  { category: 'image', name: 'Stable Diffusion', slug: 'stable-diffusion', description: '开源AI图像生成模型', url: 'https://stability.ai', featured: 0, sort_order: 6 },
  { category: 'image', name: 'DALL-E 3', slug: 'dalle', description: 'OpenAI 图像生成模型', url: 'https://openai.com/dall-e-3', featured: 0, sort_order: 7 },
  
  // AI视频工具
  { category: 'video', name: 'LibTV', slug: 'libtv', description: '专业AI视频创作平台，支持Seedance 2.0（真人参考）', url: 'https://ai-bot.cn/tools/libtv', featured: 1, sort_order: 1 },
  { category: 'video', name: '新 VibePaper', slug: 'vibepaper', description: '短剧制作团队的AI协作工作台，节点式无限画布', url: 'https://ai-bot.cn/tools/vibepaper', featured: 1, sort_order: 2 },
  { category: 'video', name: 'Runway', slug: 'runway', description: '专业AI视频编辑与生成', url: 'https://runwayml.com', featured: 1, sort_order: 3 },
  { category: 'video', name: 'Pika', slug: 'pika', description: 'AI视频生成工具', url: 'https://pika.art', featured: 1, sort_order: 4 },
  { category: 'video', name: 'Sora', slug: 'sora', description: 'OpenAI 视频生成模型', url: 'https://openai.com/sora', featured: 0, sort_order: 5 },
  
  // AI音频工具
  { category: 'audio', name: '豆包', slug: 'doubao-audio', description: '语音合成与识别', url: 'https://www.doubao.com', featured: 1, sort_order: 1 },
  { category: 'audio', name: 'ElevenLabs', slug: 'elevenlabs', description: '高质量AI语音合成', url: 'https://elevenlabs.io', featured: 1, sort_order: 2 },
  { category: 'audio', name: 'Suno AI', slug: 'suno', description: 'AI音乐生成', url: 'https://suno.ai', featured: 1, sort_order: 3 },
  { category: 'audio', name: 'Whisper', slug: 'whisper', description: 'OpenAI 语音识别', url: 'https://openai.com/research/whisper', featured: 0, sort_order: 4 },
  
  // AI编程工具
  { category: 'dev', name: 'TRAE编程', slug: 'trae', description: 'AI编程IDE，Vibe Coding 必备！', url: 'https://ai-bot.cn/tools/trae', featured: 1, sort_order: 1 },
  { category: 'dev', name: 'Cursor', slug: 'cursor', description: 'AI原生代码编辑器', url: 'https://cursor.sh', featured: 1, sort_order: 2 },
  { category: 'dev', name: 'GitHub Copilot', slug: 'copilot', description: 'IDE 内代码补全', url: 'https://github.com/features/copilot', featured: 1, sort_order: 3 },
  { category: 'dev', name: 'v0', slug: 'v0', description: '从描述生成UI组件', url: 'https://v0.dev', featured: 1, sort_order: 4 },
  
  // AI设计工具
  { category: 'design', name: '美图设计室', slug: 'meitu-design', description: 'AI设计工具', url: 'https://ai-bot.cn/tools/meitu', featured: 1, sort_order: 1 },
  { category: 'design', name: 'Figma AI', slug: 'figma', description: 'Figma AI设计功能', url: 'https://www.figma.com', featured: 1, sort_order: 2 },
  { category: 'design', name: 'Canva', slug: 'canva', description: 'AI设计与模板工具', url: 'https://www.canva.com', featured: 0, sort_order: 3 },
  
  // AI办公工具
  { category: 'office', name: 'AiPPT', slug: 'aippt', description: 'AI快速生成高质量PPT', url: 'https://ai-bot.cn/tools/aippt', featured: 1, sort_order: 1 },
  { category: 'office', name: '响指HaiSnap', slug: 'haisnap', description: '面向工作与学习场景的通用 AI Agent 平台', url: 'https://ai-bot.cn/tools/haisnap', featured: 1, sort_order: 2 },
  { category: 'office', name: '办公小浣熊', slug: 'xiaohuanxiong', description: '最强AI数据分析助手', url: 'https://ai-bot.cn/tools/xiaohuanxiong', featured: 1, sort_order: 3 },
  { category: 'office', name: 'Microsoft Copilot', slug: 'copilot-365', description: 'Office AI助手', url: 'https://microsoft.com', featured: 0, sort_order: 4 },
  
  // AI搜索引擎
  { category: 'search', name: '秘塔AI搜索', slug: 'mita-search', description: '最好用的AI搜索工具，没有广告，直达结果', url: 'https://ai-bot.cn/tools/mita-search', featured: 1, sort_order: 1 },
  { category: 'search', name: 'Perplexity', slug: 'perplexity', description: 'AI搜索引擎', url: 'https://www.perplexity.ai', featured: 1, sort_order: 2 },
  { category: 'search', name: '秘塔AI搜索', slug: 'metaso', description: 'AI学术搜索', url: 'https://metaso.cn', featured: 0, sort_order: 3 },
  
  // AI智能体
  { category: 'agent', name: '秒哒', slug: 'miaoda', description: '无代码AI应用开发平台，一句话做应用', url: 'https://ai-bot.cn/tools/miaoda', featured: 1, sort_order: 1 },
  { category: 'agent', name: '剧火AI', slug: 'juhuo', description: 'AI短剧创作者的一站式创作Agent', url: 'https://ai-bot.cn/tools/juhuo', featured: 1, sort_order: 2 },
  { category: 'agent', name: 'RHTV', slug: 'rhtv', description: 'RunningHub 推出的原生 AI 无限画布创作工具', url: 'https://ai-bot.cn/tools/rhtv', featured: 0, sort_order: 3 },
  
  // AI开发平台
  { category: 'platform', name: 'B.AI', slug: 'b-ai', description: '基于区块链构建的大模型API聚合平台', url: 'https://ai-bot.cn/tools/b-ai', featured: 1, sort_order: 1 },
  { category: 'platform', name: 'WorldClaw', slug: 'worldclaw', description: 'World Liberty Financial 团队推出的 AI 模型聚合平台', url: 'https://ai-bot.cn/tools/worldclaw', featured: 1, sort_order: 2 },
  { category: 'platform', name: 'OpenAI API', slug: 'openai-api', description: 'OpenAI API平台', url: 'https://platform.openai.com', featured: 0, sort_order: 3 },
  
  // AI学习网站
  { category: 'learning', name: 'LiblibAI', slug: 'liblibai', description: 'AI学习与社区平台', url: 'https://www.liblib.ai', featured: 1, sort_order: 1 },
  { category: 'learning', name: 'OpenAI《构建 Agents 实用指南》', slug: 'agents-guide', description: '（PDF文件）– AI教程资料', url: 'https://ai-bot.cn/tools/agents-guide', featured: 1, sort_order: 2 },
  { category: 'learning', name: 'Claude 官方《Agent 构建指南》', slug: 'claude-agent', description: '（中文版）', url: 'https://ai-bot.cn/tools/claude-agent', featured: 1, sort_order: 3 },
  { category: 'learning', name: '谷歌《智能体Agent》白皮书', slug: 'google-agent', description: '（中文版）', url: 'https://ai-bot.cn/tools/google-agent', featured: 0, sort_order: 4 },
  { category: 'learning', name: 'Anthropic《AI 经济指数报告》', slug: 'anthropic-report', description: '38页PDF（中文版）', url: 'https://ai-bot.cn/tools/anthropic-report', featured: 0, sort_order: 5 },
  { category: 'learning', name: '谷歌《Prompt Engineering》提示词工程白皮书', slug: 'prompt-guide', description: '（PDF文件） – AI教程资料', url: 'https://ai-bot.cn/tools/prompt-guide', featured: 0, sort_order: 6 },
];

// 插入工具
console.log('插入工具数据...');
const insertTool = db.prepare(`
  INSERT INTO tools (category_id, name, slug, description, url, icon, featured, sort_order)
  VALUES (?, ?, ?, ?, ?, ?, ?, ?)
`);

tools.forEach(tool => {
  const categoryId = categoryIds[tool.category];
  if (categoryId) {
    insertTool.run(
      categoryId,
      tool.name,
      tool.slug,
      tool.description,
      tool.url,
      '',
      tool.featured,
      tool.sort_order
    );
  }
});

console.log(`✅ 数据迁移完成！`);
console.log(`- 分类数量: ${categories.length}`);
console.log(`- 工具数量: ${tools.length}`);

process.exit(0);
