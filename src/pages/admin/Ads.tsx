import { useEffect, useState } from 'react';
import { Save, Megaphone, Code } from 'lucide-react';
import { api } from '../../api';

interface AdSlot {
  id: number;
  name: string;
  position: string;
  code: string;
  width: string;
  height: string;
  active: number;
}

const AdminAds = () => {
  const [adSlots, setAdSlots] = useState<AdSlot[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchAdSlots();
  }, []);

  const fetchAdSlots = async () => {
    try {
      const data = await api.getAdSlots();
      setAdSlots(data);
    } catch (error) {
      console.error('Failed to fetch ad slots:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (slot: AdSlot) => {
    setSaving(true);
    try {
      await api.updateAdSlot(slot.id, slot);
      alert('保存成功！');
    } catch (error) {
      console.error('Failed to save ad slot:', error);
      alert('保存失败');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = (index: number) => {
    const newSlots = [...adSlots];
    newSlots[index].active = newSlots[index].active === 1 ? 0 : 1;
    setAdSlots(newSlots);
  };

  const handleCodeChange = (index: number, code: string) => {
    const newSlots = [...adSlots];
    newSlots[index].code = code;
    setAdSlots(newSlots);
  };

  if (loading) {
    return <div className="text-white">加载中...</div>;
  }

  return (
    <div>
      <div className="flex items-center space-x-3 mb-6">
        <Megaphone className="w-8 h-8 text-cyan-400" />
        <h1 className="font-cyber text-2xl font-bold text-white">广告位管理</h1>
      </div>

      <div className="cyber-card rounded-lg p-6 mb-6">
        <div className="flex items-center space-x-2 mb-4 text-yellow-400 bg-yellow-400/10 p-4 rounded-lg">
          <Code className="w-5 h-5" />
          <div className="text-sm">
            <strong>广告联盟说明：</strong>请在下方粘贴广告联盟（如Google AdSense、百度联盟等）提供的广告代码。
            系统会自动在对应的广告位展示您粘贴的广告代码。
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {adSlots.map((slot, index) => (
          <div key={slot.id} className="cyber-card rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <h2 className="font-cyber text-lg font-bold text-white">{slot.name}</h2>
                <span className="text-gray-500 text-sm">位置: {slot.position}</span>
                <span className="text-gray-500 text-sm">尺寸: {slot.width}x{slot.height}</span>
              </div>
              <div className="flex items-center space-x-4">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={slot.active === 1}
                    onChange={() => handleToggleActive(index)}
                    className="w-4 h-4 accent-cyan-400"
                  />
                  <span className="ml-2 text-sm text-gray-400">
                    {slot.active === 1 ? '已启用' : '已禁用'}
                  </span>
                </label>
                <button
                  onClick={() => handleSave(slot)}
                  disabled={saving}
                  className="cyber-btn inline-flex items-center space-x-2"
                >
                  <Save className="w-4 h-4" />
                  <span>保存</span>
                </button>
              </div>
            </div>
            
            <div>
              <label className="block text-sm text-gray-400 mb-2">广告代码（粘贴广告联盟代码）</label>
              <textarea
                value={slot.code}
                onChange={(e) => handleCodeChange(index, e.target.value)}
                className="cyber-textarea w-full rounded font-mono text-sm"
                rows={6}
                placeholder="<script>广告联盟代码...</script>"
              />
            </div>

            {slot.active === 1 && slot.code && (
              <div className="mt-4">
                <label className="block text-sm text-gray-400 mb-2">广告预览</label>
                <div className="bg-gray-800 rounded-lg p-4 min-h-[100px] flex items-center justify-center">
                  <div 
                    dangerouslySetInnerHTML={{ __html: slot.code }}
                    className="max-w-full"
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminAds;
