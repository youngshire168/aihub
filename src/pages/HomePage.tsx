import { useEffect, useState, useRef } from 'react';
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

const fuzzySearch = (query: string, items: any[], fields: string[] = ['name', 'description', 'tags', 'category_name']) => {
  if (!query.trim()) return [];
  
  const queryLower = query.toLowerCase().trim();
  const queryWords = queryLower.split(/\s+/);
  
  const results = items.map(item => {
    let score = 0;
    let matchedFields: string[] = [];
    
    fields.forEach(field => {
      const fieldValue = String(item[field] || '').toLowerCase();
      if (!fieldValue) return;
      
      if (fieldValue === queryLower) {
        score += 100;
        if (!matchedFields.includes(field)) matchedFields.push(field);
      } else if (fieldValue.startsWith(queryLower)) {
        score += 80;
        if (!matchedFields.includes(field)) matchedFields.push(field);
      } else if (fieldValue.includes(queryLower)) {
        score += 60;
        if (!matchedFields.includes(field)) matchedFields.push(field);
      }
      
      queryWords.forEach(word => {
        if (word.length < 1) return;
        
        if (fieldValue === word) {
          score += 40;
          if (!matchedFields.includes(field)) matchedFields.push(field);
        } else if (fieldValue.startsWith(word)) {
          score += 30;
          if (!matchedFields.includes(field)) matchedFields.push(field);
        } else if (fieldValue.includes(word)) {
          score += 20;
          if (!matchedFields.includes(field)) matchedFields.push(field);
        }
        
        const words = fieldValue.split(/[\s\-_,\/，、。!！?？#@$%^&*()（）【】[\]]+/);
        words.forEach(w => {
          w = w.trim();
          if (!w) return;
          
          if (w === word) {
            score += 15;
            if (!matchedFields.includes(field)) matchedFields.push(field);
          } else if (w.startsWith(word)) {
            score += 10;
            if (!matchedFields.includes(field)) matchedFields.push(field);
          } else if (w.includes(word)) {
            score += 5;
            if (!matchedFields.includes(field)) matchedFields.push(field);
          }
        });
      });
      
      const pinyinMatch = fieldValue.match(/[a-z0-9]+/gi);
      if (pinyinMatch) {
        queryWords.forEach(word => {
          pinyinMatch.forEach(py => {
            if (py.includes(word) || word.includes(py)) {
              score += 30;
              if (!matchedFields.includes(field)) matchedFields.push(field);
            }
          });
        });
      }
    });
    
    return { ...item, score, matchedFields };
  });
  
  return results
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 15);
};

const HomePage = () => {
  const { toolCategories, setToolCategories, tools, setTools, articles, setArticles, adSlots, setAdSlots } = useStore();
  const [loading, setLoading] = useState(true);
  const [localSeoSettings, setLocalSeoSettings] = useState<{ title: string; description: string; keywords: string } | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchParams] = useSearchParams();
  const [activeArticleTab, setActiveArticleTab] = useState<string>('all');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [articleCategories, setArticleCategories] = useState<any[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const articleTabs = [
    { id: 'all', name: '全部', categoryId: null },
    ...articleCategories.map((cat) => ({
      id: `category-${cat.id}`,
      name: cat.name,
      categoryId: cat.id,
    })),
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categories, toolsData, articlesData, adsData, seoData, articleCats] = await Promise.all([
          api.getToolCategories(),
          api.getTools(),
          api.getArticles(),
          api.getAdSlots(),
          fetch('/api/seo/home').then(res => res.json()).catch(() => ({ title: '', keywords: '', description: '' })),
          api.getArticleCategories().catch(() => []),
        ]);
        setToolCategories(categories);
        setTools(toolsData);
        setArticles(articlesData);
        setAdSlots(adsData);
        setArticleCategories(articleCats);
        if (seoData && (seoData.title || seoData.description || seoData.keywords)) {
          console.log('SEO Data loaded:', seoData);
          setLocalSeoSettings({
            title: seoData.title,
            description: seoData.description,
            keywords: seoData.keywords,
          });
        } else {
          console.log('SEO Data not valid:', seoData);
        }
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

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (searchQuery.trim().length >= 2) {
      const results = fuzzySearch(searchQuery, tools);
      setSuggestions(results);
      setShowSuggestions(results.length > 0);
      setSelectedIndex(-1);
    } else if (searchQuery.trim().length === 1) {
      const results = fuzzySearch(searchQuery, tools);
      if (results.length > 0) {
        setSuggestions(results);
        setShowSuggestions(true);
        setSelectedIndex(-1);
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [searchQuery, tools]);

  const handleSearchInputChange = (value: string) => {
    setSearchQuery(value);
  };

  const handleSuggestionClick = (suggestion: any) => {
    setSearchQuery(suggestion.name);
    setShowSuggestions(false);
    inputRef.current?.blur();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions || suggestions.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev < suggestions.length - 1 ? prev + 1 : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : suggestions.length - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && suggestions[selectedIndex]) {
        handleSuggestionClick(suggestions[selectedIndex]);
      }
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
      setSelectedIndex(-1);
    }
  };

  const filteredTools = tools.filter((t: any) => {
    const categoryMatch = !selectedCategory ||
      toolCategories.find((c: any) => c.slug === selectedCategory)?.id === t.category_id;
    const searchMatch = !searchQuery ||
      fuzzySearch(searchQuery, [t]).length > 0 ||
      t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.description.toLowerCase().includes(searchQuery.toLowerCase());
    return categoryMatch && searchMatch;
  });

  const filteredArticles = articles.filter((article: any) => {
    const activeTab = articleTabs.find((tab) => tab.id === activeArticleTab);
    if (!activeTab || activeTab.categoryId === null) {
      return true;
    }
    return article.category_id === activeTab.categoryId;
  }).slice(0, 6);

  const headerAd = adSlots.find((s: any) => s.position === 'header');
  const sidebarAd = adSlots.find((s: any) => s.position === 'sidebar');
  const footerAd = adSlots.find((s: any) => s.position === 'footer');
  const topBannerAd1 = adSlots.find((s: any) => s.position === 'top-banner-1');
  const topBannerAd2 = adSlots.find((s: any) => s.position === 'top-banner-2');
  const middleBannerAd = adSlots.find((s: any) => s.position === 'middle-banner');
  const toolListTopAd = adSlots.find((s: any) => s.position === 'tool-list-top');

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
        title={localSeoSettings?.title || 'AIBOX TOOLS - AI人工智能工具导航'}
        description={localSeoSettings?.description || '发现最前沿的AI人工智能工具，提升您的工作效率和创造力。'}
        keywords={localSeoSettings?.keywords || 'AI工具,人工智能,AI软件,AI导航,AI工具箱'}
      />
      
      <div className="min-h-screen cyber-grid-bg">
        
        <header className="sticky top-0 z-50 bg-opacity-95 backdrop-blur-md border-b border-cyan-400/20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 py-4">
              <div className="flex items-center space-x-6">
                <Link to="/" className="flex items-center space-x-3">
                  <div className="relative">
                    <Zap className="w-10 h-10 text-cyan-400" />
                    <div className="absolute inset-0 bg-cyan-400/30 blur-lg" />
                  </div>
                  <div>
                    <h1 className="font-cyber text-2xl font-bold">
                      <span className="text-cyan-400">AIBOX</span>
                      <span className="text-pink-500"> TOOLS</span>
                    </h1>
                    <p className="text-xs text-gray-500 font-cyber">AI工具箱</p>
                  </div>
                </Link>
                
                <nav className="hidden md:flex items-center space-x-2">
                  <Link to="/" className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-cyan-400 transition-colors">首页</Link>
                  <Link to="/tools" className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-cyan-400 transition-colors">AI工具</Link>
                  <Link to="/articles" className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-cyan-400 transition-colors">资讯文章</Link>
                  <Link to="/submit" className="px-4 py-2 text-sm font-medium bg-cyan-400/20 text-cyan-400 rounded hover:bg-cyan-400/30 transition-colors">提交网站</Link>
                </nav>
              </div>
              
              </div>
          </div>
        </header>

        <main>
          <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12">
            <div className="container mx-auto px-4">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-6">
                  <h2 className="font-cyber text-3xl md:text-4xl font-bold text-white mb-4">
                    发现最佳 <span className="text-cyan-400">AI工具</span>
                  </h2>
                  <p className="text-gray-400 text-lg">
                    探索前沿新兴的AI人工智能工具，提升您的工作效率和创造力
                  </p>
                </div>
                
                <div className="relative" ref={searchRef}>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-pink-500/20 blur-3xl opacity-50" />
                  <div className="absolute inset-0 bg-gradient-to-b from-cyan-400/10 to-transparent" />
                  <div className="relative h-[150px] flex items-center justify-center">
                    <div className="relative w-full max-w-3xl mx-4">
                      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-2xl opacity-30 blur-sm" />
                      <div className="absolute inset-0.5 bg-gray-900/95 rounded-2xl" />
                      <div className="relative flex items-center">
                        <input
                          ref={inputRef}
                          type="text"
                          value={searchQuery}
                          onChange={(e) => handleSearchInputChange(e.target.value)}
                          onKeyDown={handleKeyDown}
                          onFocus={() => {
                            if (suggestions.length > 0) {
                              setShowSuggestions(true);
                            }
                          }}
                          placeholder="搜索AI工具、分类或关键词..."
                          className="w-full h-14 pl-6 pr-6 py-4 text-base bg-transparent text-white placeholder-gray-500 outline-none"
                        />
                      </div>
                      
                      {showSuggestions && suggestions.length > 0 && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-gray-900/95 backdrop-blur-md border border-cyan-400/30 rounded-xl overflow-hidden shadow-2xl z-50">
                          <div className="p-2">
                            <div className="text-xs text-gray-500 px-3 py-2 border-b border-gray-800">
                              找到 {suggestions.length} 个相关工具
                            </div>
                            {suggestions.map((suggestion, index) => (
                              <button
                                key={suggestion.id}
                                onClick={() => handleSuggestionClick(suggestion)}
                                className={`w-full px-4 py-3 flex items-center justify-between rounded-lg transition-colors ${
                                  selectedIndex === index
                                    ? 'bg-cyan-400/20 text-cyan-400'
                                    : 'text-gray-300 hover:bg-gray-800'
                                }`}
                              >
                                <div className="flex-1 text-left">
                                  <div className="font-medium text-white">{suggestion.name}</div>
                                  <div className="text-xs text-gray-500 mt-1 line-clamp-1">
                                    {suggestion.description}
                                  </div>
                                </div>
                                <div className="ml-4 flex-shrink-0">
                                  <span className="text-xs bg-cyan-400/20 text-cyan-400 px-2 py-1 rounded">
                                    {suggestion.category_name}
                                  </span>
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap justify-center gap-4 mt-4">
                  <span className="text-gray-500 text-sm">热门搜索:</span>
                  <button 
                    onClick={() => setSearchQuery('AI绘画')}
                    className="text-cyan-400 text-sm hover:text-cyan-300 transition-colors"
                  >
                    AI绘画
                  </button>
                  <button 
                    onClick={() => setSearchQuery('ChatGPT')}
                    className="text-cyan-400 text-sm hover:text-cyan-300 transition-colors"
                  >
                    ChatGPT
                  </button>
                  <button 
                    onClick={() => setSearchQuery('视频生成')}
                    className="text-cyan-400 text-sm hover:text-cyan-300 transition-colors"
                  >
                    视频生成
                  </button>
                  <button 
                    onClick={() => setSearchQuery('编程辅助')}
                    className="text-cyan-400 text-sm hover:text-cyan-300 transition-colors"
                  >
                    编程辅助
                  </button>
                </div>
              </div>
            </div>
          </div>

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
                        <Link
                          to={`/tool/${tool.id}`}
                          className="inline-flex items-center space-x-1 text-cyan-400 hover:text-cyan-300 text-sm font-medium"
                        >
                          <span>详情</span>
                          <ChevronRight className="w-4 h-4" />
                        </Link>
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

          {middleBannerAd?.active && (
            <div className="container mx-auto px-4 py-6">
              <div className="cyber-card rounded-lg p-4 flex items-center justify-center">
                <div 
                  className="text-center w-full"
                  dangerouslySetInnerHTML={{ __html: middleBannerAd.code }}
                />
                {!middleBannerAd.code && (
                  <div className="text-gray-500 text-sm flex items-center justify-center space-x-2">
                    <span className="w-20 h-12 border border-dashed border-pink-500 rounded flex items-center justify-center text-pink-500">728×90</span>
                    <span>工具栏与资讯栏之间广告位</span>
                  </div>
                )}
              </div>
            </div>
          )}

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

              <div className="flex flex-wrap gap-2 mb-6">
                {articleTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveArticleTab(tab.id)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      activeArticleTab === tab.id
                        ? 'bg-cyan-400 text-black'
                        : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50 hover:text-gray-300'
                    }`}
                  >
                    {tab.name}
                  </button>
                ))}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredArticles.map((article: any) => (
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