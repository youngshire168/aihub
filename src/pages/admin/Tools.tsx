import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, X, Star, Wrench } from 'lucide-react';
import { api } from '../../api';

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
}

const AdminTools = () => {
  const [tools, setTools] = useState<Tool[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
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
  };

  const handleEdit = (tool: Tool) => {
    setEditingTool(tool);
    setFormData(tool);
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
                  {tool.featured === 1 && <Star className="w-5 h-5 text-yellow-400 mx-auto" fill="currentColor" />}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => handleEdit(tool)}
                    className="text-blue-400 hover:text-blue-300 mr-4"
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
          <div className="cyber-card rounded-lg p-6 w-full max-w-lg mx-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-cyber text-lg font-bold text-white">
                {editingTool ? '编辑工具' : '添加工具'}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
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
              <div className="flex items-center space-x-4">
                <div className="flex-1">
                  <label className="block text-sm text-gray-400 mb-1">排序</label>
                  <input
                    type="number"
                    value={formData.sort_order}
                    onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value) || 0 })}
                    className="cyber-input w-full rounded"
                  />
                </div>
                <div className="flex items-center mt-6">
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
              <div className="flex space-x-3 pt-2">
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
