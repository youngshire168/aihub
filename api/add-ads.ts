import db from './database';

const newAdSlots = [
  { name: '顶部横幅广告位1', position: 'top-banner-1', code: '', width: '468', height: '60', active: 1 },
  { name: '顶部横幅广告位2', position: 'top-banner-2', code: '', width: '468', height: '60', active: 1 },
  { name: '工具栏与资讯栏之间广告位', position: 'middle-banner', code: '', width: '728', height: '90', active: 1 },
  { name: '工具列表顶部广告位', position: 'tool-list-top', code: '', width: '300', height: '250', active: 1 },
  { name: '工具页横幅广告位', position: 'tool-page-banner', code: '', width: '728', height: '90', active: 1 },
  { name: '工具页正方形广告位', position: 'tool-page-square', code: '', width: '300', height: '250', active: 1 },
  { name: '资讯页横幅广告位', position: 'article-page-banner', code: '', width: '728', height: '90', active: 1 },
  { name: '资讯页正方形广告位', position: 'article-page-square', code: '', width: '300', height: '250', active: 1 },
];

console.log('开始添加新广告位...');

const insertAdSlot = db.prepare(
  'INSERT OR IGNORE INTO ad_slots (name, position, code, width, height, active) VALUES (?, ?, ?, ?, ?, ?)'
);

for (const adSlot of newAdSlots) {
  try {
    insertAdSlot.run(
      adSlot.name,
      adSlot.position,
      adSlot.code,
      adSlot.width,
      adSlot.height,
      adSlot.active
    );
    console.log(`✓ 添加广告位: ${adSlot.name} (${adSlot.position})`);
  } catch (error) {
    console.error(`✗ 添加广告位失败: ${adSlot.name}`, error);
  }
}

console.log('');
console.log('✅ 广告位添加完成！');
console.log('');
console.log('📊 广告位列表：');
const allSlots = db.prepare('SELECT name, position, active FROM ad_slots ORDER BY id').all();
allSlots.forEach((slot: any, index: number) => {
  console.log(`  ${index + 1}. ${slot.name} [${slot.position}] ${slot.active ? '✓' : '✗'}`);
});
