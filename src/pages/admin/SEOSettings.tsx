import { useEffect, useState } from 'react';
import { Settings, Save } from 'lucide-react';
import { useStore } from '../../store';

interface SEOSettings {
  page: string;
  title: string;
  keywords: string;
  description: string;
}

const SEOSettingsPage = () => {
  const { setSeoSettings } = useStore();
  const [seoData, setSeoData] = useState<SEOSettings>({
    page: 'home',
    title: '',
    keywords: '',
    description: '',
  });
  const [siteName, setSiteName] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetchSEOData();
    fetchSiteName();
  }, []);

  const fetchSEOData = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/seo/home');
      if (response.ok) {
        const data = await response.json();
        setSeoData(data);
      }
    } catch (error) {
      console.error('Failed to fetch SEO data:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchSiteName = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/site-name');
      if (response.ok) {
        const data = await response.json();
        setSiteName(data.site_name);
      }
    } catch (error) {
      console.error('Failed to fetch site name:', error);
    }
  };

  const handleSaveSEO = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    
    try {
      const response = await fetch('http://localhost:3001/api/seo/home', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(seoData),
      });

      if (response.ok) {
        setSaved(true);
        setSeoSettings(seoData);
        setTimeout(() => setSaved(false), 3000);
      }
    } catch (error) {
      console.error('Failed to save SEO settings:', error);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveSiteName = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    
    try {
      const response = await fetch('http://localhost:3001/api/site-name', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ site_name: siteName }),
      });

      if (response.ok) {
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
      }
    } catch (error) {
      console.error('Failed to save site name:', error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="text-white">加载中...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Settings className="w-8 h-8 text-cyan-400" />
          <h1 className="font-cyber text-2xl font-bold text-white">SEO设置</h1>
        </div>
      </div>

      <div className="cyber-card rounded-lg p-6 mb-6">
        <h2 className="text-white font-medium mb-4">网站基本信息</h2>
        <form onSubmit={handleSaveSiteName} className="space-y-6">
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              网站名称 <span className="text-cyan-400">*</span>
            </label>
            <input
              type="text"
              value={siteName}
              onChange={(e) => setSiteName(e.target.value)}
              className="cyber-input w-full rounded"
              placeholder="输入网站名称"
              required
            />
            <p className="text-gray-500 text-xs mt-1">网站名称将显示在页面标题中，例如：ChatGPT - 网站名称</p>
          </div>

          <div className="flex items-center space-x-4 pt-4">
            <button
              type="submit"
              disabled={saving}
              className="cyber-btn inline-flex items-center space-x-2"
            >
              <Save className="w-5 h-5" />
              <span>{saving ? '保存中...' : '保存网站名称'}</span>
            </button>
            
            {saved && (
              <span className="text-green-400 text-sm animate-pulse">
                ✓ 保存成功
              </span>
            )}
          </div>
        </form>
      </div>

      <div className="cyber-card rounded-lg p-6">
        <h2 className="text-white font-medium mb-4">首页SEO设置</h2>
        <form onSubmit={handleSaveSEO} className="space-y-6">
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              页面
            </label>
            <input
              type="text"
              value="首页"
              disabled
              className="cyber-input w-full rounded bg-gray-800/50 cursor-not-allowed"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              SEO标题 <span className="text-cyan-400">*</span>
            </label>
            <input
              type="text"
              value={seoData.title}
              onChange={(e) => setSeoData({ ...seoData, title: e.target.value })}
              className="cyber-input w-full rounded"
              placeholder="输入网站标题"
              required
            />
            <p className="text-gray-500 text-xs mt-1">建议长度：60个字符以内</p>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              关键词 <span className="text-cyan-400">*</span>
            </label>
            <input
              type="text"
              value={seoData.keywords}
              onChange={(e) => setSeoData({ ...seoData, keywords: e.target.value })}
              className="cyber-input w-full rounded"
              placeholder="关键词1,关键词2,关键词3"
              required
            />
            <p className="text-gray-500 text-xs mt-1">多个关键词用英文逗号分隔</p>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">
              网站描述 <span className="text-cyan-400">*</span>
            </label>
            <textarea
              value={seoData.description}
              onChange={(e) => setSeoData({ ...seoData, description: e.target.value })}
              className="cyber-textarea w-full rounded"
              rows={4}
              placeholder="输入网站描述"
              required
            />
            <p className="text-gray-500 text-xs mt-1">建议长度：150-200个字符</p>
          </div>

          <div className="flex items-center space-x-4 pt-4">
            <button
              type="submit"
              disabled={saving}
              className="cyber-btn inline-flex items-center space-x-2"
            >
              <Save className="w-5 h-5" />
              <span>{saving ? '保存中...' : '保存SEO设置'}</span>
            </button>
            
            {saved && (
              <span className="text-green-400 text-sm animate-pulse">
                ✓ 保存成功
              </span>
            )}
          </div>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-800">
          <h3 className="text-white font-medium mb-4">SEO优化建议</h3>
          <ul className="space-y-2 text-gray-400 text-sm">
            <li className="flex items-start space-x-2">
              <span className="text-cyan-400">•</span>
              <span>标题应该简洁明了，包含核心关键词</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-cyan-400">•</span>
              <span>关键词选择与网站内容高度相关的词</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="text-cyan-400">•</span>
              <span>描述要能准确概括网站内容，吸引用户点击</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SEOSettingsPage;
