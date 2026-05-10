import db from './database';

console.log('🔧 开始修复工具分类关联问题...\n');

// 建立 category_id 映射 (旧ID -> 新ID)
const categoryMapping: Record<number, number> = {
  1: 27,   // AI对话/LLM
  2: 28,   // AI图片处理
  3: 29,   // AI编程开发
  4: 30,   // AI视频工具
  5: 31,   // AI音频处理
  6: 32,   // AI办公文档
  7: 33,   // AI搜索研究
  8: 34,   // AI开源模型
  9: 35,   // AI效率工具
  10: 36,  // AI设计工具
  11: 37,  // AI教育学习
  12: 38,  // AI医疗健康
  13: 39,  // AI游戏娱乐
  14: 40,  // AI电商营销
  15: 41,  // AI算力平台
  16: 42,  // AI人像增强
  17: 43,  // AI声音处理
  18: 44,  // AI内容创作
};

// 统计修复情况
let fixedCount = 0;
let totalTools = 0;

console.log('📊 修复进度：');
for (const [oldId, newId] of Object.entries(categoryMapping)) {
  const tools = db.prepare('SELECT COUNT(*) as count FROM tools WHERE category_id = ?').get(parseInt(oldId)) as any;
  if (tools.count > 0) {
    console.log(`  分类 ${oldId} -> ${newId}: ${tools.count} 个工具`);
    fixedCount += tools.count;
  }
  totalTools += tools.count;
}

console.log(`\n总计需要修复: ${fixedCount} 个工具`);

// 执行修复
console.log('\n⏳ 开始修复工具的 category_id...');

for (const [oldId, newId] of Object.entries(categoryMapping)) {
  const result = db.prepare('UPDATE tools SET category_id = ? WHERE category_id = ?').run(newId, parseInt(oldId));
  if (result.changes > 0) {
    console.log(`  ✓ 修复了 ${result.changes} 个工具 (category_id: ${oldId} -> ${newId})`);
  }
}

console.log('\n✅ 修复完成！');

// 验证修复结果
console.log('\n📋 验证修复结果：');
const verifyQuery = `
  SELECT 
    tc.name as category_name,
    COUNT(t.id) as tool_count
  FROM tools t
  LEFT JOIN tool_categories tc ON t.category_id = tc.id
  GROUP BY t.category_id
  ORDER BY tc.sort_order
`;

const results = db.prepare(verifyQuery).all() as any[];
results.forEach((row: any) => {
  console.log(`  ${row.category_name}: ${row.tool_count} 个工具`);
});

console.log(`\n总计: ${results.reduce((sum: number, r: any) => sum + r.tool_count, 0)} 个工具`);
console.log('\n🎉 所有工具现在都已正确关联到分类！');
