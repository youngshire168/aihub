import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, X, FolderOpen } from 'lucide-react';
import { api } from '../../api';

interface Category {
  id?: number;
  name: string;
  slug: string;
  icon: string;
  description: string;
  sort_order: number;
}

const AdminToolCategories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [formData, setFormData] = useState<Category>({
    name: '',
    slug: '',
    icon: 'FolderOpen',
    description: '',
    sort_order: 0,
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const data = await api.getToolCategories();
      setCategories(data);
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingCategory?.id) {
        await api.updateToolCategory(editingCategory.id, formData);
      } else {
        await api.createToolCategory(formData);
      }
      setShowModal(false);
      setEditingCategory(null);
      setFormData({ name: '', slug: '', icon: 'FolderOpen', description: '', sort_order: 0 });
      fetchCategories();
    } catch (error) {
      console.error('Failed to save category:', error);
    }
  };

  const handleEdit = (category: Category) => {
    setEditingCategory(category);
    setFormData(category);
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('确定要删除这个分类吗？')) {
      try {
        await api.deleteToolCategory(id);
        fetchCategories();
      } catch (error) {
        console.error('Failed to delete category:', error);
      }
    }
  };

  const handleAdd = () => {
    setEditingCategory(null);
    setFormData({ name: '', slug: '', icon: 'FolderOpen', description: '', sort_order: 0 });
    setShowModal(true);
  };

  if (loading) {
    return <div className="text-white">加载中...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-cyber text-2xl font-bold text-white">工具分类管理</h1>
        <button onClick={handleAdd} className="cyber-btn inline-flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>添加分类</span>
        </button>
      </div>

      <div className="cyber-card rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-800">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">排序</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">名称</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">标识</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">描述</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {categories.map((category) => (
              <tr key={category.id} className="hover:bg-gray-800/50">
                <td className="px-6 py-4 text-white">{category.sort_order}</td>
                <td className="px-6 py-4 text-white font-medium">{category.name}</td>
                <td className="px-6 py-4 text-cyan-400">{category.slug}</td>
                <td className="px-6 py-4 text-gray-400 text-sm">{category.description}</td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => handleEdit(category)}
                    className="text-blue-400 hover:text-blue-300 mr-4"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => category.id && handleDelete(category.id)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {categories.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            暂无分类
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="cyber-card rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-cyber text-lg font-bold text-white">
                {editingCategory ? '编辑分类' : '添加分类'}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-1">分类名称</label>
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
                <label className="block text-sm text-gray-400 mb-1">图标</label>
                <select
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  className="cyber-select w-full rounded"
                >
                  <option value="FolderOpen">FolderOpen</option>
                  <option value="MessageCircle">MessageCircle</option>
                  <option value="Image">Image</option>
                  <option value="PenTool">PenTool</option>
                  <option value="Video">Video</option>
                  <option value="Music">Music</option>
                  <option value="Code">Code</option>
                </select>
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
              <div>
                <label className="block text-sm text-gray-400 mb-1">排序</label>
                <input
                  type="number"
                  value={formData.sort_order}
                  onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value) || 0 })}
                  className="cyber-input w-full rounded"
                />
              </div>
              <div className="flex space-x-3">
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

export default AdminToolCategories;
