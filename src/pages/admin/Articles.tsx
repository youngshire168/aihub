import { useEffect, useState } from 'react';
import { Plus, Edit2, Trash2, X, Eye, Star, FileText } from 'lucide-react';
import { api } from '../../api';

interface Article {
  id?: number;
  category_id: number;
  title: string;
  slug: string;
  summary: string;
  content: string;
  cover_image: string;
  author: string;
  view_count: number;
  featured: number;
  published: number;
  category_name?: string;
}

const AdminArticles = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingArticle, setEditingArticle] = useState<Article | null>(null);
  const [formData, setFormData] = useState<Article>({
    category_id: 0,
    title: '',
    slug: '',
    summary: '',
    content: '',
    cover_image: '',
    author: 'Admin',
    featured: 0,
    published: 1,
    view_count: 0,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalArticles, setTotalArticles] = useState(0);
  const articlesPerPage = 10;

  useEffect(() => {
    fetchData();
  }, [currentPage]);

  const fetchData = async () => {
    try {
      const [articlesData, categoriesData] = await Promise.all([
        api.getArticles(),
        api.getArticleCategories(),
      ]);
      setArticles(articlesData);
      setTotalArticles(articlesData.length);
      setCategories(categoriesData);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const totalPages = Math.ceil(totalArticles / articlesPerPage);
  const currentArticles = articles.slice(
    (currentPage - 1) * articlesPerPage,
    currentPage * articlesPerPage
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingArticle?.id) {
        await api.updateArticle(editingArticle.id, formData);
      } else {
        await api.createArticle(formData);
      }
      setShowModal(false);
      setEditingArticle(null);
      resetForm();
      fetchData();
    } catch (error) {
      console.error('Failed to save article:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      category_id: categories[0]?.id || 0,
      title: '',
      slug: '',
      summary: '',
      content: '',
      cover_image: '',
      author: 'Admin',
      featured: 0,
      published: 1,
      view_count: 0,
    });
  };

  const handleEdit = (article: Article) => {
    setEditingArticle(article);
    setFormData(article);
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('确定要删除这篇文章吗？')) {
      try {
        await api.deleteArticle(id);
        fetchData();
      } catch (error) {
        console.error('Failed to delete article:', error);
      }
    }
  };

  const handleAdd = () => {
    resetForm();
    setEditingArticle(null);
    setShowModal(true);
  };

  if (loading) {
    return <div className="text-white">加载中...</div>;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <FileText className="w-8 h-8 text-cyan-400" />
          <h1 className="font-cyber text-2xl font-bold text-white">文章管理</h1>
        </div>
        <button onClick={handleAdd} className="cyber-btn inline-flex items-center space-x-2">
          <Plus className="w-5 h-5" />
          <span>添加文章</span>
        </button>
      </div>

      <div className="cyber-card rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-800">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">文章</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">分类</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-400 uppercase">精选</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-400 uppercase">发布</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-gray-400 uppercase">阅读</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-400 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {currentArticles.map((article) => (
              <tr key={article.id} className="hover:bg-gray-800/50">
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-3">
                    {article.cover_image ? (
                      <img src={article.cover_image} alt={article.title} className="w-12 h-12 rounded object-cover" />
                    ) : (
                      <div className="w-12 h-12 rounded bg-cyan-400/20 flex items-center justify-center">
                        <FileText className="w-6 h-6 text-cyan-400" />
                      </div>
                    )}
                    <div>
                      <div className="text-white font-medium">{article.title}</div>
                      <div className="text-gray-500 text-xs">{article.author}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-gray-400 text-sm">{article.category_name}</td>
                <td className="px-6 py-4 text-center">
                  {article.featured === 1 && <Star className="w-5 h-5 text-yellow-400 mx-auto" fill="currentColor" />}
                </td>
                <td className="px-6 py-4 text-center">
                  {article.published === 1 ? (
                    <span className="text-green-400 text-sm">已发布</span>
                  ) : (
                    <span className="text-gray-500 text-sm">草稿</span>
                  )}
                </td>
                <td className="px-6 py-4 text-center">
                  <span className="flex items-center justify-center text-gray-400 text-sm">
                    <Eye className="w-4 h-4 mr-1" />
                    {article.view_count}
                  </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => handleEdit(article)}
                    className="text-blue-400 hover:text-blue-300 mr-4"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => article.id && handleDelete(article.id)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {articles.length === 0 && (
          <div className="text-center py-12 text-gray-500">
            暂无文章
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center space-x-2 mt-6">
          <button
            onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-800 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700 transition-colors"
          >
            上一页
          </button>
          <span className="text-gray-400">
            第 {currentPage} / {totalPages} 页
          </span>
          <button
            onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-gray-800 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-700 transition-colors"
          >
            下一页
          </button>
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 overflow-y-auto py-8">
          <div className="cyber-card rounded-lg p-6 w-full max-w-3xl mx-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-cyber text-lg font-bold text-white">
                {editingArticle ? '编辑文章' : '添加文章'}
              </h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">文章标题</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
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
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">文章分类</label>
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
                  <label className="block text-sm text-gray-400 mb-1">作者</label>
                  <input
                    type="text"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    className="cyber-input w-full rounded"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">封面图片URL</label>
                <input
                  type="url"
                  value={formData.cover_image}
                  onChange={(e) => setFormData({ ...formData, cover_image: e.target.value })}
                  className="cyber-input w-full rounded"
                  placeholder="https://..."
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">摘要</label>
                <textarea
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  className="cyber-textarea w-full rounded"
                  rows={2}
                  placeholder="文章简短描述..."
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-1">文章内容（HTML格式）</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="cyber-textarea w-full rounded font-mono"
                  rows={10}
                  placeholder="<p>文章内容...</p>"
                  required
                />
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.featured === 1}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked ? 1 : 0 })}
                    className="w-4 h-4 accent-cyan-400"
                  />
                  <span className="ml-2 text-sm text-gray-400">精选文章</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.published === 1}
                    onChange={(e) => setFormData({ ...formData, published: e.target.checked ? 1 : 0 })}
                    className="w-4 h-4 accent-cyan-400"
                  />
                  <span className="ml-2 text-sm text-gray-400">立即发布</span>
                </label>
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

export default AdminArticles;
