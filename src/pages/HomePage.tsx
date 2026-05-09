import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Zap, ChevronRight, MessageCircle, Image, PenTool, Video, Music, Code } from 'lucide-react';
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
};

const HomePage = () => {
  const { toolCategories, setToolCategories, tools, setTools, articles, setArticles, adSlots, setAdSlots } = useStore();
  const [loading, setLoading] = useState(true);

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

  const featuredTools = tools.filter((t: any) => t.featured === 1).slice(0, 6);
  const latestArticles = articles.slice(0, 3);
  const headerAd = adSlots.find((s: any) => s.position === 'header');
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
        <Header />

        {headerAd?.active && headerAd?.code && (
          <div className="container mx-auto px-4 py-4">
            <div 
              className="mx-auto rounded-lg overflow-hidden"
              dangerouslySetInnerHTML={{ __html: headerAd.code }}
            />
          </div>
        )}

        <main>
          <section className="relative py-20 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-cyan-900/10 to-transparent" />
            <div className="container mx-auto px-4 relative">
              <div className="max-w-4xl mx-auto text-center fade-in">
                <h1 className="font-cyber text-4xl md:text-6xl font-bold mb-6">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 cyber-glow">
                    发现AI工具
                  </span>
                </h1>
                <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                  探索全球最优秀的AI工具和资源，为你的创意和工作赋能
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/tools" className="cyber-btn inline-flex items-center justify-center">
                    <span>浏览全部工具</span>
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </Link>
                  <Link to="/articles" className="cyber-btn-outline inline-flex items-center justify-center">
                    阅读资讯
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-cyber text-2xl font-bold text-white">
                  <span className="text-cyan-400">//</span> 工具分类
                </h2>
                <Link to="/tools" className="text-cyan-400 hover:text-cyan-300 flex items-center">
                  查看全部 <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
                {toolCategories.slice(0, 6).map((category: any, index: number) => {
                  const IconComponent = iconMap[category.icon] || Zap;
                  return (
                    <Link
                      key={category.id}
                      to={`/tools/${category.slug}`}
                      className={`cyber-card rounded-lg p-6 text-center fade-in stagger-${index + 1}`}
                    >
                      <div className="w-12 h-12 mx-auto mb-3 rounded-lg bg-gradient-to-br from-cyan-400/20 to-purple-500/20 flex items-center justify-center">
                        <IconComponent className="w-6 h-6 text-cyan-400" />
                      </div>
                      <h3 className="font-medium text-white text-sm">{category.name}</h3>
                    </Link>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="py-16">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-cyber text-2xl font-bold text-white">
                  <span className="text-cyan-400">//</span> 精选工具
                </h2>
                <Link to="/tools" className="text-cyan-400 hover:text-cyan-300 flex items-center">
                  查看全部 <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredTools.map((tool: any) => (
                  <ToolCard key={tool.id} tool={tool} />
                ))}
              </div>
            </div>
          </section>

          <section className="py-16 bg-gradient-to-b from-transparent via-cyan-900/5 to-transparent">
            <div className="container mx-auto px-4">
              <div className="flex items-center justify-between mb-8">
                <h2 className="font-cyber text-2xl font-bold text-white">
                  <span className="text-cyan-400">//</span> 最新资讯
                </h2>
                <Link to="/articles" className="text-cyan-400 hover:text-cyan-300 flex items-center">
                  查看全部 <ChevronRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {latestArticles.map((article: any) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </div>
          </section>

          {footerAd?.active && footerAd?.code && (
            <div className="container mx-auto px-4 py-8">
              <div 
                className="mx-auto rounded-lg overflow-hidden"
                dangerouslySetInnerHTML={{ __html: footerAd.code }}
              />
            </div>
          )}
        </main>

        <Footer />
      </div>
    </>
  );
};

export default HomePage;
