import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Zap, Search, ChevronRight, MessageCircle, Image, PenTool, Video, Music, Code, FileText, Brain, Settings, BookOpen, Users, Wand2, BarChart3 } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ToolCard from '../components/ToolCard';
import ArticleCard from '../components/ArticleCard';
import SEO from '../components/SEO';
import { api } from '../api';
import { useStore } from '../store';

const iconMap: Record<string, any> = {
  MessageCircle,
  Image,
  PenTool,
  Video,
  Music,
  Code,
  FileText,
  Brain,
  Settings,
  BookOpen,
  Users,
  Wand2,
  BarChart3,
};

const HomePage = () => {
  const { toolCategories, setToolCategories, tools, setTools, articles, setArticles, adSlots, setAdSlots } = useStore();
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categories, toolsData, articlesData, adsData] = await Promise.all([
          api.getToolCategories(),
          api.getTools(),
          api.getArticles(),
          api.getAdSlots(),
        ]);
        setToolCategories(categories);
        setTools(toolsData);
        setArticles(articlesData);
        setAdSlots(adsData);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [setToolCategories, setTools, setArticles, setAdSlots]);

  useEffect(() => {
    const search = searchParams.get('search');
    if (search) {
      setSearchQuery(search);
    }
  }, [searchParams]);

  const filteredTools = tools.filter((t: any) => {
    const categoryMatch = !selectedCategory || 
      toolCategories.find((c: any) => c.slug === selectedCategory)?.id === t.category_id;
    const searchMatch = !searchQuery || 
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  });

  const latestArticles = articles.slice(0, 6);
  const headerAd = adSlots.find((s: any) => s.position === 'header');
  const sidebarAd = adSlots.find((s: any) => s.position === 'sidebar');
  const footerAd = adSlots.find((s: any) => s.position === 'footer');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center cyber-grid-bg">
        <div className="text-center">
          <Zap className="w-16 h-16 text-cyan-400 mx-auto animate-pulse" />
          <p className="mt-4 text-cyan-400 font-cyber">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO
        title="AI导航 - 发现最前沿的AI工具"
        description="探索全球最优秀的AI工具和应用，从ChatGPT到Midjourney，一站式发现最新的人工智能技术和资源。"
        keywords="AI工具,人工智能,ChatGPT,Midjourney,AI导航,AI软件"
      />
      
      <div className="min-h-screen cyber-grid-bg">
        <div className="scan-line" />
        
        <header className="sticky top-0 z-50 bg-opacity-95 backdrop-blur-md border-b border-cyan-400/20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 py-4">
              <Link to="/" className="flex items-center space-x-3">
                <div className="relative">
                  <Zap className="w-10 h-10 text-cyan-400" />
                  <div className="absolute inset-0 bg-cyan-400/30 blur-lg" />
                </div>
                <div>
                  <h1 className="font-cyber text-2xl font-bold">
                    <span className="text-cyan-400">NEURAL</span>
                    <span className="text-pink-500">HUB</span>
                  </h1>
                  <p className="text-xs text-gray-500 font-cyber">AI TOOL DIRECTORY // 赛博导航</p>
                </div>
              </Link>
              
              <div className="flex items-center space-x-4">
                <nav className="hidden md:flex items-center space-x-4 text-sm">
                  <a href="#" className="text-cyan-400 hover:text-cyan-300">博客</a>
                  <span className="text-gray-600">|</span>
                  <a href="#" className="text-cyan-400 hover:text-cyan-300">登录</a>
                  <span className="text-gray-600">|</span>
                  <Link to="/admin" className="text-cyan-400 hover:text-cyan-300">后台</Link>
                </nav>
                
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="搜索工具名称或描述..."
                    className="cyber-input pl-10 pr-4 py-2 w-64 rounded"
                  />
                </div>
              </div>
            </div>
          </div>
        </header>

        <main>
          {headerAd?.active && (
            <div className="container mx-auto px-4 py-4">
              <div className="cyber-card rounded-lg p-4 flex items-center justify-center">
                <div 
                  className="text-center"
                  dangerouslySetInnerHTML={{ __html: headerAd.code }}
                />
                {!headerAd.code && (
                  <div className="text-gray-500 text-sm flex items-center space-x-2">
                    <span className="w-16 h-8 border border-dashed border-pink-500 rounded flex items-center justify-center text-pink-500">728×90</span>
                    <span>顶部横幅广告位</span>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="container mx-auto px-4 py-6">
            <div className="flex flex-col lg:flex-row gap-6">
              <aside className="lg:w-56 flex-shrink-0">
                <div className="cyber-card rounded-lg p-4 sticky top-24">
                  <h3 className="font-cyber text-sm font-bold text-cyan-400 mb-4 border-b border-cyan-400/20 pb-2">
                    CATEGORY
                  </h3>
                  <div className="space-y-1">
                    <button
                      onClick={() => setSelectedCategory(null)}
                      className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${
                        !selectedCategory
                          ? 'bg-cyan-400/20 text-cyan-400'
                          : 'text-gray-400 hover:bg-cyan-400/10 hover:text-cyan-400'
                      }`}
                    >
                      <span className="flex items-center justify-between">
                        <span>全部</span>
                        <span className="text-xs opacity-70">{tools.length} 个工具</span>
                      </span>
                    </button>
                    {toolCategories.map((category: any) => {
                      const IconComponent = iconMap[category.icon] || Zap;
                      const toolCount = tools.filter((t: any) => t.category_id === category.id).length;
                      return (
                        <button
                          key={category.id}
                          onClick={() => setSelectedCategory(category.slug)}
                          className={`w-full text-left px-3 py-2 rounded text-sm transition-colors flex items-center space-x-2 ${
                            selectedCategory === category.slug
                              ? 'bg-cyan-400/20 text-cyan-400'
                              : 'text-gray-400 hover:bg-cyan-400/10 hover:text-cyan-400'
                          }`}
                        >
                          <IconComponent className="w-4 h-4" />
                          <span className="flex-1">{category.name}</span>
                          <span className="text-xs opacity-70">{toolCount}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {sidebarAd?.active && (
                  <div className="cyber-card rounded-lg mt-6 p-4">
                    <div 
                      dangerouslySetInnerHTML={{ __html: sidebarAd.code }}
                    />
                    {!sidebarAd.code && (
                      <div className="text-center py-16 text-gray-500">
                        <div className="w-24 h-24 border border-dashed border-pink-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                          <span className="text-pink-500 text-sm">300×250</span>
                        </div>
                        <div className="text-sm">侧边栏广告位</div>
                      </div>
                    )}
                  </div>
                )}
              </aside>

              <div className="flex-1">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-gray-500 text-sm">当前分类:</span>
                    <span className="text-yellow-400 ml-2 font-bold">
                      {selectedCategory 
                        ? toolCategories.find((c: any) => c.slug === selectedCategory)?.name 
                        : '全部'
                      }
                    </span>
                    {searchQuery && (
                      <span className="text-gray-500 ml-2 text-sm">
                        · 搜索: "{searchQuery}"
                      </span>
                    )}
                  </div>
                  <span className="text-gray-500 text-sm">
                    {filteredTools.length} 个工具
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {filteredTools.map((tool: any) => (
                    <div 
                      key={tool.id} 
                      className="cyber-card rounded-lg p-4 hover:border-cyan-400 transition-all group"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-cyber text-lg font-bold text-white group-hover:text-cyan-400 transition-colors">
                          {tool.name}
                        </h3>
                        {tool.featured === 1 && (
                          <span className="text-xs bg-yellow-400/20 text-yellow-400 px-2 py-0.5 rounded">
                            精选
                          </span>
                        )}
                      </div>
                      <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                        {tool.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs bg-cyan-400/20 text-cyan-400 px-2 py-1 rounded">
                          {tool.category_name}
                        </span>
                        <a
                          href={tool.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1 text-cyan-400 hover:text-cyan-300 text-sm font-medium"
                        >
                          <span>访问</span>
                          <ChevronRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                {filteredTools.length === 0 && (
                  <div className="cyber-card rounded-lg p-12 text-center">
                    <Zap className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <p className="text-gray-400">暂无工具</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <section className="py-12 bg-gradient-to-b from-transparent via-cyan-900/5 to-transparent">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-cyber text-xl font-bold text-white">
                  <span className="text-cyan-400">//</span> 最新资讯
                </h2>
                <Link to="/articles" className="text-cyan-400 hover:text-cyan-300 flex items-center text-sm">
                  查看全部 <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {latestArticles.map((article: any) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </div>
          </section>

          {footerAd?.active && (
            <div className="container mx-auto px-4 py-6">
              <div className="cyber-card rounded-lg p-4">
                <div 
                  className="text-center"
                  dangerouslySetInnerHTML={{ __html: footerAd.code }}
                />
                {!footerAd.code && (
                  <div className="text-center text-gray-500 text-sm flex items-center justify-center space-x-2">
                    <span className="w-16 h-8 border border-dashed border-pink-500 rounded flex items-center justify-center text-pink-500">728×90</span>
                    <span>底部横幅广告位</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;
