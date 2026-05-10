import db from './database';

const detailAdSlots = [
  { name: '工具详情页横幅广告位', position: 'tool-detail-banner', code: '', width: '728', height: '90', active: 1 },
  { name: '工具详情页正方形广告位', position: 'tool-detail-square', code: '', width: '300', height: '250', active: 1 },
  { name: '资讯详情页横幅广告位', position: 'article-detail-banner', code: '', width: '728', height: '90', active: 1 },
  { name: '资讯详情页正方形广告位', position: 'article-detail-square', code: '', width: '300', height: '250', active: 1 },
];

console.log('🔧 添加详情页广告位...\n');

const insertAdSlot = db.prepare(
  'INSERT OR IGNORE INTO ad_slots (name, position, code, width, height, active) VALUES (?, ?, ?, ?, ?, ?)'
);

for (const adSlot of detailAdSlots) {
  try {
    insertAdSlot.run(
      adSlot.name,
      adSlot.position,
      adSlot.code,
      adSlot.width,
      adSlot.height,
      adSlot.active
    );
    console.log(`✓ 添加: ${adSlot.name} (${adSlot.position})`);
  } catch (error) {
    console.error(`✗ 添加失败: ${adSlot.name}`, error);
  }
}

console.log('\n✅ 详情页广告位添加完成！');
console.log('\n📋 所有广告位：');
const allSlots = db.prepare('SELECT name, position, active FROM ad_slots ORDER BY id').all() as any[];
allSlots.forEach((slot: any, index: number) => {
  console.log(`  ${index + 1}. ${slot.name} [${slot.position}] ${slot.active ? '✓' : '✗'}`);
});
