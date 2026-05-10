import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Zap, ChevronRight, Filter } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ToolCard from '../components/ToolCard';
import SEO from '../components/SEO';
import { api } from '../api';
import { useStore } from '../store';

const ToolsPage = () => {
  const { categoryId } = useParams<{ categoryId?: string }>();
  const { toolCategories, setToolCategories, tools, setTools, adSlots } = useStore();
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(categoryId || null);
  
  const toolBannerAd = adSlots.find((s: any) => s.position === 'tool-page-banner');
  const toolSquareAd = adSlots.find((s: any) => s.position === 'tool-page-square');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categories, toolsData] = await Promise.all([
          api.getToolCategories(),
          api.getTools(),
        ]);
        setToolCategories(categories);
        setTools(toolsData);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [setToolCategories, setTools]);

  useEffect(() => {
    setSelectedCategory(categoryId || null);
  }, [categoryId]);

  const filteredTools = selectedCategory
    ? tools.filter((t: any) => {
        const category = toolCategories.find((c: any) => c.slug === selectedCategory);
        return category ? t.category_id === category.id : true;
      })
    : tools;

  const currentCategory = toolCategories.find((c: any) => c.slug === selectedCategory);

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
        title={currentCategory ? `${currentCategory.name} - AI工具` : 'AI工具导航'}
        description={currentCategory?.description || '浏览所有AI工具和资源'}
        keywords="AI工具,人工智能,AI软件,AI应用"
      />
      
      <div className="min-h-screen cyber-grid-bg">
        <div className="scan-line" />
        <Header />

        <main className="container mx-auto px-4 py-8">
          <nav className="flex items-center space-x-2 text-sm text-gray-400 mb-6">
            <Link to="/" className="hover:text-cyan-400 transition-colors">首页</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/tools" className="hover:text-cyan-400 transition-colors">AI工具</Link>
            {currentCategory && (
              <>
                <ChevronRight className="w-4 h-4" />
                <span className="text-cyan-400">{currentCategory.name}</span>
              </>
            )}
          </nav>

          {toolBannerAd?.active && (
            <div className="mb-6">
              <div className="cyber-card rounded-lg p-4 flex items-center justify-center">
                <div 
                  className="text-center w-full"
                  dangerouslySetInnerHTML={{ __html: toolBannerAd.code }}
                />
                {!toolBannerAd.code && (
                  <div className="text-gray-500 text-sm flex items-center justify-center space-x-2">
                    <span className="w-20 h-12 border border-dashed border-pink-500 rounded flex items-center justify-center text-pink-500">728×90</span>
                    <span>工具页横幅广告位</span>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="lg:w-64 flex-shrink-0">
              <div className="space-y-4">
                {toolSquareAd?.active && (
                  <div className="cyber-card rounded-lg p-4">
                    <div 
                      className="text-center"
                      dangerouslySetInnerHTML={{ __html: toolSquareAd.code }}
                    />
                    {!toolSquareAd.code && (
                      <div className="text-center py-12 text-gray-500">
                        <div className="w-full h-48 border border-dashed border-pink-500 rounded-lg flex items-center justify-center mb-2">
                          <span className="text-pink-500 text-sm">300×250</span>
                        </div>
                        <div className="text-sm">正方形广告位</div>
                      </div>
                    )}
                  </div>
                )}

                <div className="cyber-card rounded-lg p-4 sticky top-24">
                  <div className="flex items-center space-x-2 mb-4">
                  <Filter className="w-5 h-5 text-cyan-400" />
                  <h3 className="font-cyber text-sm font-bold text-white">分类筛选</h3>
                </div>
                
                <ul className="space-y-2">
                  <li>
                    <Link
                      to="/tools"
                      className={`block px-3 py-2 rounded transition-colors ${
                        !selectedCategory
                          ? 'bg-cyan-400/20 text-cyan-400'
                          : 'text-gray-400 hover:bg-cyan-400/10 hover:text-cyan-400'
                      }`}
                    >
                      全部工具
                    </Link>
                  </li>
                  {toolCategories.map((category: any) => (
                    <li key={category.id}>
                      <Link
                        to={`/tools/${category.slug}`}
                        className={`block px-3 py-2 rounded transition-colors ${
                          selectedCategory === category.slug
                            ? 'bg-cyan-400/20 text-cyan-400'
                            : 'text-gray-400 hover:bg-cyan-400/10 hover:text-cyan-400'
                        }`}
                      >
                        {category.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              </div>
            </aside>

            <div className="flex-1">
              <div className="mb-6">
                <h1 className="font-cyber text-2xl font-bold text-white">
                  {currentCategory ? (
                    <>
                      <span className="text-cyan-400">{currentCategory.name}</span>
                      <span className="text-gray-500 text-lg ml-2">/</span>
                      <span className="text-gray-400 text-lg ml-2">
                        {filteredTools.length} 个工具
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="text-cyan-400">全部工具</span>
                      <span className="text-gray-500 text-lg ml-2">/</span>
                      <span className="text-gray-400 text-lg ml-2">
                        {filteredTools.length} 个工具
                      </span>
                    </>
                  )}
                </h1>
                {currentCategory?.description && (
                  <p className="text-gray-400 mt-2">{currentCategory.description}</p>
                )}
              </div>

              {filteredTools.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredTools.map((tool: any) => (
                    <ToolCard key={tool.id} tool={tool} />
                  ))}
                </div>
              ) : (
                <div className="cyber-card rounded-lg p-12 text-center">
                  <Zap className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">暂无工具</p>
                </div>
              )}
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ToolsPage;
