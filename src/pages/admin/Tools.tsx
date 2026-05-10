import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, X, Star, Wrench, ExternalLink, Eye } from 'lucide-react';
import { api } from '../../api';
import { Link } from 'react-router-dom';

interface Tool {
  id?: number;
  category_id: number;
  name: string;
  slug: string;
  description: string;
  url: string;
  icon: string;
  featured: number;
  sort_order: number;
  category_name?: string;
  summary?: string;
  long_description?: string;
  features?: string;
  pros?: string;
  cons?: string;
  rating?: number;
  rating_count?: number;
  view_count?: number;
  official_website?: string;
  twitter?: string;
  github?: string;
  discord?: string;
  pricing?: string;
  tags?: string;
  images?: string;
  screenshots?: string;
  use_cases?: string;
  tutorials?: string;
  alternatives?: string;
  seo_title?: string;
  seo_description?: string;
  seo_keywords?: string;
}

const AdminTools = () => {
  const [tools, setTools] = useState<Tool[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'basic' | 'detail' | 'social' | 'seo'>('basic');
  const [editingTool, setEditingTool] = useState<Tool | null>(null);
  const [formData, setFormData] = useState<Tool>({
    category_id: 0,
    name: '',
    slug: '',
    description: '',
    url: '',
    icon: '',
    featured: 0,
    sort_order: 0,
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [toolsData, categoriesData] = await Promise.all([
        api.getTools(),
        api.getToolCategories(),
      ]);
      setTools(toolsData);
      setCategories(categoriesData);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingTool?.id) {
        await api.updateTool(editingTool.id, formData);
      } else {
        await api.createTool(formData);
      }
      setShowModal(false);
      setEditingTool(null);
      resetForm();
      fetchData();
    } catch (error) {
      console.error('Failed to save tool:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      category_id: categories[0]?.id || 0,
      name: '',
      slug: '',
      description: '',
      url: '',
      icon: '',
      featured: 0,
      sort_order: 0,
    });
    setActiveTab('basic');
  };

  const handleEdit = (tool: Tool) => {
    setEditingTool(tool);
    setFormData(tool);
    setActiveTab('basic');
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('确定要删除这个工具吗？')) {
      try {
        await api.deleteTool(id);
        fetchData();
      } catch (error) {
        console.error('Failed to delete tool:', error);
      }
    }
  };

  const handleAdd = () => {
    resetForm();
    setEditingTool(null);
    setShowModal(true);
  };

  if (loading) {
    return <div className="text-white">加载中...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-cyber text-2xl font-bold text-white">AI工具管理</h1>
        <button onClick={handleAdd} className="cyber-btn inline-flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>添加工具</span>
        </button>
      </div>

      <div className="cyber-card rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-800">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">工具</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">分类</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">描述</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-400 uppercase">评分/浏览</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-400 uppercase">精选</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {tools.map((tool) => (
              <tr key={tool.id} className="hover:bg-gray-800/50">
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    {tool.icon ? (
                      <img src={tool.icon} alt={tool.name} className="w-10 h-10 rounded" />
                    ) : (
                      <div className="w-10 h-10 rounded bg-cyan-400/20 flex items-center justify-center">
                        <span className="text-cyan-400 font-bold">{tool.name.charAt(0)}</span>
                      </div>
                    )}
                    <div>
                      <div className="text-white font-medium">{tool.name}</div>
                      <div className="text-cyan-400 text-xs">{tool.url}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-400 text-sm">{tool.category_name}</td>
                <td className="px-6 py-4 text-gray-400 text-sm truncate max-w-xs">{tool.description}</td>
                <td className="px-6 py-4 text-center">
                  <div className="text-yellow-400 text-sm">{tool.rating || 4.5} ★</div>
                  <div className="text-gray-500 text-xs">{tool.view_count || 0} 浏览</div>
                </td>
                <td className="px-6 py-4 text-center">
                  {tool.featured === 1 && <Star className="w-5 h-5 text-yellow-400 mx-auto" fill="currentColor" />}
                </td>
                <td className="px-6 py-4 text-right">
                  <Link
                    to={`/tool/${tool.id}`}
                    target="_blank"
                    className="text-green-400 hover:text-green-300 mr-3 inline-block"
                    title="预览详情页"
                  >
                    <Eye className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={() => handleEdit(tool)}
                    className="text-blue-400 hover:text-blue-300 mr-3"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => tool.id && handleDelete(tool.id)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {tools.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            暂无工具
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 overflow-y-auto py-8">
          <div className="cyber-card rounded-lg p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-cyber text-lg font-bold text-white">
                {editingTool ? '编辑工具' : '添加工具'}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* 标签切换 */}
            <div className="flex space-x-1 border-b border-gray-700 mb-4">
              {[
                { id: 'basic', label: '基本信息' },
                { id: 'detail', label: '详细内容' },
                { id: 'social', label: '社交与价格' },
                { id: 'seo', label: 'SEO设置' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    activeTab === tab.id
                      ? 'text-cyan-400 border-b-2 border-cyan-400'
                      : 'text-gray-400 hover:text-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* 基本信息 */}
              {activeTab === 'basic' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">工具名称</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="cyber-input w-full rounded"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">标识（英文）</label>
                    <input
                      type="text"
                      value={formData.slug}
                      onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                      className="cyber-input w-full rounded"
                      pattern="[a-z0-9-]+"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">分类</label>
                    <select
                      value={formData.category_id}
                      onChange={(e) => setFormData({ ...formData, category_id: parseInt(e.target.value) })}
                      className="cyber-select w-full rounded"
                      required
                    >
                      <option value="">选择分类</option>
                      {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>{cat.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">网址</label>
                    <input
                      type="url"
                      value={formData.url}
                      onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                      className="cyber-input w-full rounded"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">图标URL</label>
                    <input
                      type="url"
                      value={formData.icon}
                      onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                      className="cyber-input w-full rounded"
                      placeholder="https://..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">描述</label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="cyber-textarea w-full rounded"
                      rows={3}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">排序</label>
                      <input
                        type="number"
                        value={formData.sort_order}
                        onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value) || 0 })}
                        className="cyber-input w-full rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">评分</label>
                      <input
                        type="number"
                        step="0.1"
                        value={formData.rating || 4.5}
                        onChange={(e) => setFormData({ ...formData, rating: parseFloat(e.target.value) || 4.5 })}
                        className="cyber-input w-full rounded"
                      />
                    </div>
                  </div>
                  <div className="flex items-center mt-2">
                    <input
                      type="checkbox"
                      id="featured"
                      checked={formData.featured === 1}
                      onChange={(e) => setFormData({ ...formData, featured: e.target.checked ? 1 : 0 })}
                      className="w-4 h-4 accent-cyan-400"
                    />
                    <label htmlFor="featured" className="ml-2 text-sm text-gray-400">精选工具</label>
                  </div>
                </div>
              )}

              {/* 详细内容 */}
              {activeTab === 'detail' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">简短摘要</label>
                    <textarea
                      value={formData.summary || ''}
                      onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                      className="cyber-textarea w-full rounded"
                      rows={2}
                      placeholder="100字以内的简短摘要"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">详细介绍</label>
                    <textarea
                      value={formData.long_description || ''}
                      onChange={(e) => setFormData({ ...formData, long_description: e.target.value })}
                      className="cyber-textarea w-full rounded"
                      rows={6}
                      placeholder="工具的详细介绍，支持HTML"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">功能特性（每行一个）</label>
                    <textarea
                      value={formData.features || ''}
                      onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                      className="cyber-textarea w-full rounded"
                      rows={4}
                      placeholder="智能对话&#10;多语言支持&#10;..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">优点（每行一个）</label>
                    <textarea
                      value={formData.pros || ''}
                      onChange={(e) => setFormData({ ...formData, pros: e.target.value })}
                      className="cyber-textarea w-full rounded"
                      rows={3}
                      placeholder="界面简洁&#10;免费使用&#10;..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">缺点（每行一个）</label>
                    <textarea
                      value={formData.cons || ''}
                      onChange={(e) => setFormData({ ...formData, cons: e.target.value })}
                      className="cyber-textarea w-full rounded"
                      rows={3}
                      placeholder="需要登录&#10;部分功能收费&#10;..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">标签（逗号分隔）</label>
                    <input
                      type="text"
                      value={formData.tags || ''}
                      onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                      className="cyber-input w-full rounded"
                      placeholder="AI工具,聊天机器人,..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">截图URL（逗号分隔）</label>
                    <input
                      type="text"
                      value={formData.screenshots || ''}
                      onChange={(e) => setFormData({ ...formData, screenshots: e.target.value })}
                      className="cyber-input w-full rounded"
                      placeholder="https://..., https://..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">使用场景（每行一个）</label>
                    <textarea
                      value={formData.use_cases || ''}
                      onChange={(e) => setFormData({ ...formData, use_cases: e.target.value })}
                      className="cyber-textarea w-full rounded"
                      rows={3}
                      placeholder="内容创作&#10;编程辅助&#10;..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">教程链接（JSON格式）</label>
                    <textarea
                      value={formData.tutorials || ''}
                      onChange={(e) => setFormData({ ...formData, tutorials: e.target.value })}
                      className="cyber-textarea w-full rounded"
                      rows={3}
                      placeholder='[{"title":"教程1","url":"https://..."}]'
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">替代工具（JSON格式）</label>
                    <textarea
                      value={formData.alternatives || ''}
                      onChange={(e) => setFormData({ ...formData, alternatives: e.target.value })}
                      className="cyber-textarea w-full rounded"
                      rows={3}
                      placeholder='[{"name":"替代工具1","url":"https://..."}]'
                    />
                  </div>
                </div>
              )}

              {/* 社交与价格 */}
              {activeTab === 'social' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">官网</label>
                    <input
                      type="url"
                      value={formData.official_website || ''}
                      onChange={(e) => setFormData({ ...formData, official_website: e.target.value })}
                      className="cyber-input w-full rounded"
                      placeholder="https://..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Twitter/X</label>
                    <input
                      type="url"
                      value={formData.twitter || ''}
                      onChange={(e) => setFormData({ ...formData, twitter: e.target.value })}
                      className="cyber-input w-full rounded"
                      placeholder="https://twitter.com/..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">GitHub</label>
                    <input
                      type="url"
                      value={formData.github || ''}
                      onChange={(e) => setFormData({ ...formData, github: e.target.value })}
                      className="cyber-input w-full rounded"
                      placeholder="https://github.com/..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Discord</label>
                    <input
                      type="url"
                      value={formData.discord || ''}
                      onChange={(e) => setFormData({ ...formData, discord: e.target.value })}
                      className="cyber-input w-full rounded"
                      placeholder="https://discord.gg/..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">价格方案</label>
                    <select
                      value={formData.pricing || ''}
                      onChange={(e) => setFormData({ ...formData, pricing: e.target.value })}
                      className="cyber-select w-full rounded"
                    >
                      <option value="">选择价格方案</option>
                      <option value="free">免费</option>
                      <option value="freemium">免费+付费</option>
                      <option value="paid">付费</option>
                      <option value="subscription">订阅</option>
                    </select>
                  </div>
                </div>
              )}

              {/* SEO设置 */}
              {activeTab === 'seo' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">SEO标题</label>
                    <input
                      type="text"
                      value={formData.seo_title || ''}
                      onChange={(e) => setFormData({ ...formData, seo_title: e.target.value })}
                      className="cyber-input w-full rounded"
                      placeholder="留空则使用工具名称"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">SEO描述</label>
                    <textarea
                      value={formData.seo_description || ''}
                      onChange={(e) => setFormData({ ...formData, seo_description: e.target.value })}
                      className="cyber-textarea w-full rounded"
                      rows={3}
                      placeholder="留空则使用工具描述"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">SEO关键词</label>
                    <input
                      type="text"
                      value={formData.seo_keywords || ''}
                      onChange={(e) => setFormData({ ...formData, seo_keywords: e.target.value })}
                      className="cyber-input w-full rounded"
                      placeholder="AI工具,聊天机器人,..."
                    />
                  </div>
                </div>
              )}

              <div className="flex space-x-3 pt-4 border-t border-gray-700">
                <button type="submit" className="cyber-btn flex-1">保存</button>
                <button type="button" onClick={() => setShowModal(false)} className="cyber-btn-outline flex-1">取消</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminTools;
