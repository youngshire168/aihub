import { useEffect, useState } from 'react';
import { Zap, Wrench, FileText, Megaphone, FolderOpen } from 'lucide-react';
import { api } from '../../api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    tools: 0,
    categories: 0,
    articles: 0,
    articleCategories: 0,
    ads: 0,
  });
  const [recentTools, setRecentTools] = useState<any[]>([]);
  const [recentArticles, setRecentArticles] = useState<any[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categories, tools, articles, adSlots] = await Promise.all([
          api.getToolCategories(),
          api.getTools(),
          api.getArticles(),
          api.getAdSlots(),
        ]);
        
        setStats({
          tools: tools.length,
          categories: categories.length,
          articles: articles.length,
          articleCategories: categories.length,
          ads: adSlots.length,
        });
        
        setRecentTools(tools.slice(0, 5));
        setRecentArticles(articles.slice(0, 5));
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };
    fetchData();
  }, []);

  const statCards = [
    { label: 'AI工具', value: stats.tools, icon: Wrench, color: 'from-cyan-400 to-blue-500' },
    { label: '工具分类', value: stats.categories, icon: FolderOpen, color: 'from-purple-400 to-pink-500' },
    { label: '文章', value: stats.articles, icon: FileText, color: 'from-green-400 to-emerald-500' },
    { label: '广告位', value: stats.ads, icon: Megaphone, color: 'from-orange-400 to-red-500' },
  ];

  return (
    <div>
      <h1 className="font-cyber text-2xl font-bold text-white mb-8">仪表盘</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="cyber-card rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="font-cyber text-3xl font-bold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="cyber-card rounded-lg p-6">
          <h2 className="font-cyber text-lg font-bold text-white mb-4">最近添加的工具</h2>
          <div className="space-y-3">
            {recentTools.map((tool) => (
              <div key={tool.id} className="flex items-center justify-between py-2 border-b border-gray-800 last:border-0">
                <div className="flex items-center space-x-3">
                  {tool.icon ? (
                    <img src={tool.icon} alt={tool.name} className="w-8 h-8 rounded" />
                  ) : (
                    <div className="w-8 h-8 rounded bg-cyan-400/20 flex items-center justify-center">
                      <span className="text-cyan-400 font-bold">{tool.name.charAt(0)}</span>
                    </div>
                  )}
                  <div>
                    <div className="text-white font-medium">{tool.name}</div>
                    <div className="text-gray-500 text-xs">{tool.category_name}</div>
                  </div>
                </div>
              </div>
            ))}
            {recentTools.length === 0 && (
              <p className="text-gray-500 text-center py-4">暂无工具</p>
            )}
          </div>
        </div>

        <div className="cyber-card rounded-lg p-6">
          <h2 className="font-cyber text-lg font-bold text-white mb-4">最近发布的文章</h2>
          <div className="space-y-3">
            {recentArticles.map((article) => (
              <div key={article.id} className="flex items-center justify-between py-2 border-b border-gray-800 last:border-0">
                <div className="flex-1 min-w-0">
                  <div className="text-white font-medium truncate">{article.title}</div>
                  <div className="text-gray-500 text-xs">{article.category_name}</div>
                </div>
              </div>
            ))}
            {recentArticles.length === 0 && (
              <p className="text-gray-500 text-center py-4">暂无文章</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
