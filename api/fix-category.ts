import db from './database';

console.log('开始修复工具分类关联...');

// 先查看一下当前的数据情况
console.log('\n当前分类情况：');
const categories = db.prepare('SELECT id, name, slug FROM tool_categories ORDER BY sort_order').all() as any[];
categories.forEach((cat: any) => {
  console.log(`  ${cat.id}. ${cat.name} (${cat.slug})`);
});

console.log('\n当前工具情况（按category_id分组）：');
const tools = db.prepare('SELECT category_id, COUNT(*) as count FROM tools GROUP BY category_id ORDER BY category_id').all() as any[];
tools.forEach((t: any) => {
  const category = categories.find((c: any) => c.id === t.category_id);
  console.log(`  category_id ${t.category_id}: ${t.count} 个工具 ${category ? `(${category.name})` : '(未找到分类)'}`);
});

// 检查是否有category_id不匹配的工具
console.log('\n检查数据完整性：');
const allTools = db.prepare('SELECT id, name, category_id FROM tools').all() as any[];
let orphanedTools = 0;
let validTools = 0;

allTools.forEach((tool: any) => {
  const hasCategory = categories.some((cat: any) => cat.id === tool.category_id);
  if (!hasCategory) {
    orphanedTools++;
    console.log(`  ⚠️ 工具 "${tool.name}" (ID: ${tool.id}) 指向不存在的分类 (category_id: ${tool.category_id})`);
  } else {
    validTools++;
  }
});

console.log(`\n统计：`);
console.log(`  有效工具: ${validTools}`);
console.log(`  孤立工具: ${orphanedTools}`);

// 尝试修复 - 更新所有工具的category_name字段
console.log('\n开始修复 category_name 字段...');

const updateTools = db.prepare(`
  UPDATE tools 
  SET category_name = (
    SELECT name FROM tool_categories WHERE id = tools.category_id
  )
`);

const result = updateTools.run();
console.log(`✓ 更新了 ${result.changes} 个工具的 category_name 字段`);

// 验证修复
console.log('\n验证修复结果：');
const sampleTools = db.prepare('SELECT name, category_id, category_name FROM tools LIMIT 10').all() as any[];
sampleTools.forEach((tool: any) => {
  console.log(`  - ${tool.name}: category_id=${tool.category_id}, category_name=${tool.category_name}`);
});

console.log('\n✅ 修复完成！');
