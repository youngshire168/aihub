import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'database.sqlite');
const db = new Database(dbPath);

const categories = [
  { name: 'AI对话/LLM', slug: 'llm', icon: 'MessageCircle', description: '对话式AI与大语言模型', sort_order: 1 },
  { name: 'AI图片处理', slug: 'image', icon: 'Image', description: 'AI图像生成、处理和编辑工具', sort_order: 2 },
  { name: 'AI编程开发', slug: 'coding', icon: 'Code', description: 'AI编程辅助与开发工具', sort_order: 3 },
  { name: 'AI视频工具', slug: 'video', icon: 'Video', description: 'AI视频编辑与生成工具', sort_order: 4 },
  { name: 'AI音频处理', slug: 'audio', icon: 'Music', description: 'AI语音识别与音频处理', sort_order: 5 },
  { name: 'AI办公文档', slug: 'office', icon: 'FileText', description: 'AI办公与文档处理工具', sort_order: 6 },
  { name: 'AI搜索研究', slug: 'search', icon: 'Search', description: 'AI搜索与研究工具', sort_order: 7 },
  { name: 'AI开源模型', slug: 'model', icon: 'Brain', description: '开源模型与框架', sort_order: 8 },
  { name: 'AI效率工具', slug: 'productivity', icon: 'Zap', description: 'AI效率提升与自动化工具', sort_order: 9 },
  { name: 'AI设计工具', slug: 'design', icon: 'Palette', description: 'AI设计相关工具', sort_order: 10 },
  { name: 'AI教育学习', slug: 'education', icon: 'BookOpen', description: 'AI教育与学习工具', sort_order: 11 },
  { name: 'AI医疗健康', slug: 'healthcare', icon: 'Heart', description: 'AI医疗与健康工具', sort_order: 12 },
  { name: 'AI游戏娱乐', slug: 'gaming', icon: 'Gamepad2', description: 'AI游戏与娱乐工具', sort_order: 13 },
  { name: 'AI电商营销', slug: 'ecommerce', icon: 'ShoppingCart', description: 'AI电商与营销工具', sort_order: 14 },
  { name: 'AI算力平台', slug: 'compute', icon: 'Server', description: 'AI算力与云计算平台', sort_order: 15 },
  { name: 'AI人像增强', slug: 'portrait', icon: 'User', description: 'AI人像增强与处理', sort_order: 16 },
  { name: 'AI声音处理', slug: 'voice', icon: 'Mic', description: 'AI声音克隆与合成', sort_order: 17 },
  { name: 'AI内容创作', slug: 'content', icon: 'PenTool', description: 'AI写作与内容创作', sort_order: 18 },
];

const tools = [
  { category_id: 1, name: 'ChatGPT', slug: 'chatgpt', description: 'OpenAI开发的AI对话助手，支持多轮对话、写作、编程', url: 'https://chat.openai.com', featured: 1, sort_order: 1 },
  { category_id: 1, name: 'Claude', slug: 'claude', description: 'Anthropic开发的AI助手，擅长长文本处理和代码辅助', url: 'https://claude.ai', featured: 1, sort_order: 2 },
  { category_id: 1, name: 'Gemini', slug: 'gemini', description: 'Google多模态AI助手', url: 'https://gemini.google.com', featured: 1, sort_order: 3 },
  { category_id: 1, name: '文心一言', slug: 'wenxin', description: '百度推出的生成式AI产品', url: 'https://yiyan.baidu.com', featured: 0, sort_order: 4 },
  { category_id: 1, name: '通义千问', slug: 'tongyi', description: '阿里云推出的大型语言模型', url: 'https://tongyi.aliyun.com', featured: 0, sort_order: 5 },
  { category_id: 1, name: '讯飞星火', slug: 'xinghuo', description: '科大讯飞推出的认知大模型', url: 'https://xinghuo.xfyun.cn', featured: 0, sort_order: 6 },
  { category_id: 1, name: '豆包', slug: 'doubao', description: '字节跳动推出的AI助手', url: 'https://www.doubao.com', featured: 0, sort_order: 7 },
  { category_id: 1, name: 'Kimi', slug: 'kimi', description: '月之暗面推出的长文本AI助手', url: 'https://kimi.moonshot.cn', featured: 0, sort_order: 8 },
  
  { category_id: 2, name: 'Midjourney', slug: 'midjourney', description: '高质量AI图像生成工具', url: 'https://www.midjourney.com', featured: 1, sort_order: 1 },
  { category_id: 2, name: 'DALL-E', slug: 'dalle', description: 'OpenAI的AI图像生成系统', url: 'https://openai.com/dall-e-3', featured: 1, sort_order: 2 },
  { category_id: 2, name: 'Stable Diffusion', slug: 'stable-diffusion', description: '开源AI图像生成模型', url: 'https://stability.ai', featured: 1, sort_order: 3 },
  { category_id: 2, name: 'Canva AI', slug: 'canva-ai', description: 'Canva的AI图像生成功能', url: 'https://www.canva.com', featured: 0, sort_order: 4 },
  { category_id: 2, name: 'Adobe Firefly', slug: 'firefly', description: 'Adobe的AI图像生成工具', url: 'https://www.adobe.com/firefly', featured: 0, sort_order: 5 },
  { category_id: 2, name: 'Leonardo.ai', slug: 'leonardo', description: 'AI游戏资产生成平台', url: 'https://leonardo.ai', featured: 0, sort_order: 6 },
  
  { category_id: 3, name: 'Cursor', slug: 'cursor', description: 'AI原生代码编辑器', url: 'https://cursor.sh', featured: 1, sort_order: 1 },
  { category_id: 3, name: 'GitHub Copilot', slug: 'copilot', description: 'GitHub的AI编程助手', url: 'https://github.com/features/copilot', featured: 1, sort_order: 2 },
  { category_id: 3, name: 'CodeWhisperer', slug: 'codewhisperer', description: 'Amazon的AI代码生成工具', url: 'https://aws.amazon.com/codewhisperer', featured: 0, sort_order: 3 },
  { category_id: 3, name: 'Tabnine', slug: 'tabnine', description: 'AI代码补全工具', url: 'https://tabnine.com', featured: 0, sort_order: 4 },
  { category_id: 3, name: 'Replit', slug: 'replit', description: 'AI编程平台', url: 'https://replit.com', featured: 0, sort_order: 5 },
  
  { category_id: 4, name: 'Runway', slug: 'runway', description: 'AI视频编辑与生成平台', url: 'https://runwayml.com', featured: 1, sort_order: 1 },
  { category_id: 4, name: 'Pika', slug: 'pika', description: 'AI视频生成工具', url: 'https://pika.art', featured: 1, sort_order: 2 },
  { category_id: 4, name: 'CapCut', slug: 'capcut', description: 'AI视频剪辑工具', url: 'https://www.capcut.com', featured: 0, sort_order: 3 },
  { category_id: 4, name: 'Synthesia', slug: 'synthesia', description: 'AI视频合成平台', url: 'https://www.synthesia.io', featured: 0, sort_order: 4 },
  { category_id: 4, name: 'HeyGen', slug: 'heygen', description: 'AI数字人视频生成', url: 'https://www.heygen.com', featured: 0, sort_order: 5 },
  
  { category_id: 5, name: 'ElevenLabs', slug: 'elevenlabs', description: 'AI语音合成工具', url: 'https://elevenlabs.io', featured: 1, sort_order: 1 },
  { category_id: 5, name: 'Whisper', slug: 'whisper', description: 'OpenAI的语音识别模型', url: 'https://openai.com/research/whisper', featured: 1, sort_order: 2 },
  { category_id: 5, name: 'Murf AI', slug: 'murf', description: 'AI语音生成器', url: 'https://murf.ai', featured: 0, sort_order: 3 },
  { category_id: 5, name: 'Speechify', slug: 'speechify', description: 'AI文字转语音工具', url: 'https://speechify.com', featured: 0, sort_order: 4 },
  
  { category_id: 6, name: 'Notion AI', slug: 'notion-ai', description: 'Notion的AI写作助手', url: 'https://www.notion.so/product/ai', featured: 1, sort_order: 1 },
  { category_id: 6, name: 'Microsoft 365 Copilot', slug: 'm365-copilot', description: '微软Office的AI助手', url: 'https://www.microsoft.com/microsoft-365/copilot', featured: 1, sort_order: 2 },
  { category_id: 6, name: 'Grammarly', slug: 'grammarly', description: 'AI写作辅助工具', url: 'https://www.grammarly.com', featured: 0, sort_order: 3 },
  { category_id: 6, name: 'QuillBot', slug: 'quillbot', description: 'AI改写与总结工具', url: 'https://quillbot.com', featured: 0, sort_order: 4 },
  { category_id: 6, name: 'WPS AI', slug: 'wps-ai', description: 'WPS办公软件的AI助手', url: 'https://www.wps.cn', featured: 0, sort_order: 5 },
  
  { category_id: 7, name: 'Perplexity', slug: 'perplexity', description: 'AI驱动的搜索引擎', url: 'https://www.perplexity.ai', featured: 1, sort_order: 1 },
  { category_id: 7, name: 'You.com', slug: 'you-com', description: 'AI搜索引擎', url: 'https://you.com', featured: 0, sort_order: 2 },
  { category_id: 7, name: 'Phind', slug: 'phind', description: '开发者AI搜索引擎', url: 'https://phind.com', featured: 0, sort_order: 3 },
  { category_id: 7, name: 'Consensus', slug: 'consensus', description: 'AI学术搜索引擎', url: 'https://consensus.app', featured: 0, sort_order: 4 },
  
  { category_id: 8, name: 'Llama', slug: 'llama', description: 'Meta开源大语言模型', url: 'https://ai.meta.com/llama', featured: 1, sort_order: 1 },
  { category_id: 8, name: 'Mistral', slug: 'mistral', description: 'Mistral AI开源模型', url: 'https://mistral.ai', featured: 0, sort_order: 2 },
  { category_id: 8, name: 'Falcon', slug: 'falcon', description: 'TII开源大语言模型', url: 'https://falconllm.tii.ae', featured: 0, sort_order: 3 },
  { category_id: 8, name: 'Qwen', slug: 'qwen', description: '阿里通义开源模型', url: 'https://github.com/QwenLM', featured: 0, sort_order: 4 },
  
  { category_id: 9, name: 'Raycast AI', slug: 'raycast', description: 'AI驱动的效率工具', url: 'https://raycast.com', featured: 0, sort_order: 1 },
  { category_id: 9, name: 'Notion', slug: 'notion', description: 'AI笔记与协作工具', url: 'https://www.notion.so', featured: 0, sort_order: 2 },
  { category_id: 9, name: 'Zapier', slug: 'zapier', description: 'AI自动化工作流', url: 'https://zapier.com', featured: 0, sort_order: 3 },
  
  { category_id: 10, name: 'Figma AI', slug: 'figma-ai', description: 'Figma的AI设计功能', url: 'https://www.figma.com', featured: 0, sort_order: 1 },
  { category_id: 10, name: 'Looka', slug: 'looka', description: 'AI标志设计工具', url: 'https://looka.com', featured: 0, sort_order: 2 },
  { category_id: 10, name: 'Khroma', slug: 'khroma', description: 'AI配色工具', url: 'https://www.khroma.co', featured: 0, sort_order: 3 },
  
  { category_id: 11, name: 'Khan Academy Khanmigo', slug: 'khanmigo', description: '可汗学院AI导师', url: 'https://www.khanacademy.org', featured: 0, sort_order: 1 },
  { category_id: 11, name: 'Duolingo', slug: 'duolingo', description: 'AI语言学习应用', url: 'https://www.duolingo.com', featured: 0, sort_order: 2 },
  { category_id: 11, name: 'Coursera', slug: 'coursera', description: 'AI辅助在线学习平台', url: 'https://www.coursera.org', featured: 0, sort_order: 3 },
  
  { category_id: 12, name: 'Google Med-PaLM', slug: 'med-palm', description: 'Google医疗AI模型', url: 'https://blog.google/technology/health/ai-physician', featured: 0, sort_order: 1 },
  { category_id: 12, name: 'Babylon Health', slug: 'babylon', description: 'AI健康顾问', url: 'https://www.babylonhealth.com', featured: 0, sort_order: 2 },
  
  { category_id: 13, name: 'Inworld AI', slug: 'inworld', description: 'AI游戏NPC生成平台', url: 'https://inworld.ai', featured: 0, sort_order: 1 },
  { category_id: 13, name: 'Scenario', slug: 'scenario', description: 'AI游戏资产生成', url: 'https://www.scenario.com', featured: 0, sort_order: 2 },
  
  { category_id: 14, name: 'Jasper', slug: 'jasper', description: 'AI营销内容生成', url: 'https://www.jasper.ai', featured: 0, sort_order: 1 },
  { category_id: 14, name: 'Copy.ai', slug: 'copy-ai', description: 'AI文案生成工具', url: 'https://www.copy.ai', featured: 0, sort_order: 2 },
  { category_id: 14, name: 'AdCreative.ai', slug: 'adcreative', description: 'AI广告创意生成', url: 'https://www.adcreative.ai', featured: 0, sort_order: 3 },
  
  { category_id: 15, name: 'AI算力平台', slug: 'aisuanlipingtai', description: '提供高性能AI算力服务', url: 'https://ainav.ningxiabohe.com/sites/aisuanlipingtai', featured: 1, sort_order: 1 },
  { category_id: 15, name: '晨羽智云', slug: 'chenyuzhiyun', description: '一站式AI应用商店', url: 'https://www.chenyuai.com', featured: 0, sort_order: 2 },
  { category_id: 15, name: '算家云', slug: 'suanjiayun', description: '人工智能算力服务平台', url: 'https://www.suanjiayun.com', featured: 0, sort_order: 3 },
  { category_id: 15, name: 'UCloud算力平台', slug: 'ucloud', description: '高性价比算力资源', url: 'https://www.ucloud.cn', featured: 0, sort_order: 4 },
  { category_id: 15, name: '百度飞桨AI Studio', slug: 'aistudio', description: '百度AI开发平台', url: 'https://aistudio.baidu.com', featured: 0, sort_order: 5 },
  { category_id: 15, name: '启智AI协作平台', slug: 'openi', description: 'OpenI启智开源社区', url: 'https://openi.pcl.ac.cn', featured: 0, sort_order: 6 },
  { category_id: 15, name: 'Google Colab', slug: 'colab', description: '免费GPU云端编程环境', url: 'https://colab.research.google.com', featured: 0, sort_order: 7 },
  { category_id: 15, name: '矩池云', slug: 'juchiyun', description: 'GPU云共享平台', url: 'https://www.matpool.com', featured: 0, sort_order: 8 },
  { category_id: 15, name: 'AutoDL', slug: 'autodl', description: 'GPU算力租赁平台', url: 'https://www.autodl.com', featured: 0, sort_order: 9 },
  
  { category_id: 16, name: 'Remini', slug: 'remini', description: 'AI人像增强与修复', url: 'https://www.remini.ai', featured: 0, sort_order: 1 },
  { category_id: 16, name: 'cutout.pro', slug: 'cutout', description: 'AI人像处理工具', url: 'https://www.cutout.pro', featured: 0, sort_order: 2 },
  { category_id: 16, name: 'Photoroom', slug: 'photoroom', description: 'AI背景移除工具', url: 'https://www.photoroom.com', featured: 0, sort_order: 3 },
  
  { category_id: 17, name: 'Voice.ai', slug: 'voice-ai', description: 'AI声音克隆工具', url: 'https://voice.ai', featured: 0, sort_order: 1 },
  { category_id: 17, name: 'Resemble.ai', slug: 'resemble', description: 'AI语音克隆平台', url: 'https://www.resemble.ai', featured: 0, sort_order: 2 },
  { category_id: 17, name: 'Voicemaker', slug: 'voicemaker', description: 'AI语音合成工具', url: 'https://voicemaker.in', featured: 0, sort_order: 3 },
  
  { category_id: 18, name: 'ChatGPT Writer', slug: 'chatgpt-writer', description: 'AI写作助手', url: 'https://chatgptwriter.ai', featured: 0, sort_order: 1 },
  { category_id: 18, name: 'Jasper AI', slug: 'jasper-ai', description: 'AI内容生成平台', url: 'https://www.jasper.ai', featured: 0, sort_order: 2 },
  { category_id: 18, name: 'Writesonic', slug: 'writesonic', description: 'AI文章写作工具', url: 'https://writesonic.com', featured: 0, sort_order: 3 },
  { category_id: 18, name: 'Article Forge', slug: 'article-forge', description: 'AI自动文章生成', url: 'https://www.articleforge.com', featured: 0, sort_order: 4 },
];

console.log('开始导入数据...');
console.log(`数据库路径: ${dbPath}`);

// 禁用外键约束
db.pragma('foreign_keys = OFF');

try {
  // 清空现有数据
  db.exec('DELETE FROM tools');
  db.exec('DELETE FROM tool_categories');
  console.log('✓ 已清空现有数据');

  // 导入分类
  const insertCategory = db.prepare(
    'INSERT INTO tool_categories (name, slug, icon, description, sort_order) VALUES (?, ?, ?, ?, ?)'
  );

  for (const category of categories) {
    insertCategory.run(
      category.name,
      category.slug,
      category.icon,
      category.description,
      category.sort_order
    );
  }
  console.log(`✓ 导入 ${categories.length} 个分类`);

  // 导入工具
  const insertTool = db.prepare(
    'INSERT INTO tools (category_id, name, slug, description, url, icon, featured, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
  );

  for (const tool of tools) {
    insertTool.run(
      tool.category_id,
      tool.name,
      tool.slug,
      tool.description,
      tool.url,
      '',
      tool.featured || 0,
      tool.sort_order || 0
    );
  }
  console.log(`✓ 导入 ${tools.length} 个工具`);

  console.log('');
  console.log('✅ 数据导入完成！');
  console.log('');
  console.log('📊 统计信息：');
  console.log(`  - 总分类数: ${categories.length}`);
  console.log(`  - 总工具数: ${tools.length}`);

  // 重新启用外键约束
  db.pragma('foreign_keys = ON');
} catch (error) {
  console.error('导入失败:', error);
  db.pragma('foreign_keys = ON');
  process.exit(1);
}
