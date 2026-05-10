import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Zap, ChevronRight, ExternalLink, ArrowLeft, Star, CheckCircle, XCircle, Clock, Shield, Award, 
  Globe, Twitter, Github, MessageSquare, Tag, DollarSign, Image as ImageIcon, Play, BookOpen
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { api } from '../api';
import { useStore } from '../store';

interface Tool {
  id: number;
  name: string;
  description: string;
  url: string;
  icon: string;
  category_id: number;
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
  featured?: number;
  updated_at?: string;
}

const ToolDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { tools, adSlots } = useStore();
  const [tool, setTool] = useState<Tool | null>(null);
  const [loading, setLoading] = useState(true);
  const [relatedTools, setRelatedTools] = useState<any[]>([]);
  
  const toolDetailBannerAd = adSlots.find((s: any) => s.position === 'tool-detail-banner');

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const fetchTool = async () => {
      try {
        if (id) {
          const data = await api.getTool(parseInt(id));
          setTool(data);
          
          try {
            await fetch(`/api/tools/${id}/view`, { method: 'PUT' });
          } catch {}
          
          const related = tools.filter((t: any) => 
            t.category_id === data.category_id && t.id !== parseInt(id)
          ).slice(0, 6);
          setRelatedTools(related);
        }
      } catch (error) {
        console.error('Failed to fetch tool:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTool();
  }, [id, tools]);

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

  if (!tool) {
    return (
      <div className="min-h-screen flex items-center justify-center cyber-grid-bg">
        <div className="text-center">
          <Zap className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">工具不存在</p>
          <Link to="/tools" className="cyber-btn-outline mt-4 inline-block">
            返回工具列表
          </Link>
        </div>
      </div>
    );
  }

  const featuresList = tool.features ? tool.features.split('\n').filter(Boolean) : [];
  const prosList = tool.pros ? tool.pros.split('\n').filter(Boolean) : [
    '界面简洁直观，易于上手',
    '功能强大，满足多种需求',
    '持续更新，不断优化体验',
  ];
  const consList = tool.cons ? tool.cons.split('\n').filter(Boolean) : [
    '部分高级功能需要付费',
    '网络延迟可能影响体验',
  ];
  const useCasesList = tool.use_cases ? tool.use_cases.split('\n').filter(Boolean) : [];
  const tagsList = tool.tags ? tool.tags.split(',').filter(Boolean) : [];
  const screenshotsList = tool.screenshots ? tool.screenshots.split(',').filter(Boolean) : [];
  
  let tutorialsList: Array<{title: string, url: string}> = [];
  if (tool.tutorials) {
    try {
      tutorialsList = JSON.parse(tool.tutorials);
    } catch {}
  }
  
  let alternativesList: Array<{name: string, url: string}> = [];
  if (tool.alternatives) {
    try {
      alternativesList = JSON.parse(tool.alternatives);
    } catch {}
  }

  const featuresData = [
    { icon: Zap, title: '智能高效', desc: '基于先进AI技术，提供智能化服务' },
    { icon: Shield, title: '安全可靠', desc: '严格的数据安全保护措施' },
    { icon: Clock, title: '快速响应', desc: '毫秒级响应速度，提升工作效率' },
    { icon: Globe, title: '全球服务', desc: '支持多语言，全球用户均可使用' },
  ];

  const pricingLabels: Record<string, string> = {
    free: '免费',
    freemium: '免费+付费',
    paid: '付费',
    subscription: '订阅',
  };

  return (
    <>
      <SEO
        title={tool.seo_title || tool.name}
        description={tool.seo_description || tool.description}
        keywords={tool.seo_keywords || `AI工具,${tool.name},${tool.category_name || 'AI软件'}`}
      />
      
      <div className="min-h-screen cyber-grid-bg">
        <Header />

        <main className="container mx-auto px-4 py-8">
          <nav className="flex items-center space-x-2 text-sm text-gray-400 mb-6">
            <Link to="/" className="hover:text-cyan-400 transition-colors">首页</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/tools" className="hover:text-cyan-400 transition-colors">AI工具</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-cyan-400">{tool.name}</span>
          </nav>

          {/* 头部信息 */}
          <div className="cyber-card rounded-xl p-8 mb-8">
            <div className="flex flex-col lg:flex-row items-start gap-8">
              <div className="flex-1 flex flex-col lg:flex-row items-start gap-8">
                <div className="flex-shrink-0">
                  {tool.icon ? (
                    <img
                      src={tool.icon}
                      alt={tool.name}
                      className="w-32 h-32 rounded-xl bg-gradient-to-br from-cyan-400/20 to-purple-500/20 p-4 object-cover"
                    />
                  ) : (
                    <div className="w-32 h-32 rounded-xl bg-gradient-to-br from-cyan-400/20 to-purple-500/20 flex items-center justify-center">
                      <span className="text-5xl font-bold text-cyan-400">
                        {tool.name.charAt(0)}
                      </span>
                    </div>
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-3">
                    <h1 className="font-cyber text-4xl font-bold text-white">
                      {tool.name}
                    </h1>
                    {tool.featured && (
                      <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm border border-yellow-500/30">
                        精选工具
                      </span>
                    )}
                    {tool.pricing && (
                      <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-sm border border-green-500/30">
                        {pricingLabels[tool.pricing] || tool.pricing}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-4 mb-4">
                    {tool.category_name && (
                      <span className="cyber-badge">
                        {tool.category_name}
                      </span>
                    )}
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      <span className="text-yellow-400 font-medium">{tool.rating || 4.5}</span>
                      <span className="text-gray-500 text-sm">({tool.rating_count || 0} 评价)</span>
                    </div>
                    <span className="text-gray-500 text-sm">
                      <Zap className="w-4 h-4 inline mr-1" />
                      {tool.view_count || 0} 浏览
                    </span>
                  </div>
                  
                  <p className="text-gray-300 text-lg mb-4 leading-relaxed">
                    {tool.summary || tool.description}
                  </p>
                  
                  {tagsList.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-6">
                      {tagsList.map((tag, i) => (
                        <span key={i} className="px-3 py-1 bg-cyan-500/10 text-cyan-300 rounded-full text-sm border border-cyan-500/20">
                          <Tag className="w-3 h-3 inline mr-1" />
                          {tag.trim()}
                        </span>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex flex-wrap gap-4">
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cyber-btn inline-flex items-center space-x-2"
                    >
                      <span>立即体验</span>
                      <ExternalLink className="w-5 h-5" />
                    </a>
                    
                    {tool.official_website && (
                      <a
                        href={tool.official_website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="cyber-btn-outline inline-flex items-center space-x-2"
                      >
                        <Globe className="w-5 h-5" />
                        <span>访问官网</span>
                      </a>
                    )}
                    
                    <div className="flex gap-2">
                      {tool.twitter && (
                        <a
                          href={tool.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                          title="Twitter"
                        >
                          <Twitter className="w-5 h-5 text-gray-300" />
                        </a>
                      )}
                      {tool.github && (
                        <a
                          href={tool.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                          title="GitHub"
                        >
                          <Github className="w-5 h-5 text-gray-300" />
                        </a>
                      )}
                      {tool.discord && (
                        <a
                          href={tool.discord}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-gray-800 hover:bg-gray-700 rounded-lg transition-colors"
                          title="Discord"
                        >
                          <MessageSquare className="w-5 h-5 text-gray-300" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              
              {/* 右侧广告栏 */}
              <div className="lg:w-80 flex-shrink-0">
                <div className="cyber-card rounded-xl p-4 h-full border-cyan-500/30">
                  {toolDetailBannerAd?.active && toolDetailBannerAd.code ? (
                    <div 
                      className="w-full"
                      dangerouslySetInnerHTML={{ __html: toolDetailBannerAd.code }}
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-64 text-gray-500">
                      <div className="w-full h-48 border border-dashed border-pink-500/30 rounded-lg flex items-center justify-center mb-2">
                        <span className="text-sm text-pink-400">300×250</span>
                      </div>
                      <span className="text-xs">工具详情页右侧广告位</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* 截图 */}
          {screenshotsList.length > 0 && (
            <div className="cyber-card rounded-xl p-6 mb-8">
              <h2 className="font-cyber text-xl font-bold text-white mb-4 flex items-center">
                <ImageIcon className="w-6 h-6 text-cyan-400 mr-2" />
                截图预览
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {screenshotsList.map((src, i) => (
                  <img
                    key={i}
                    src={src.trim()}
                    alt={`${tool.name} 截图 ${i + 1}`}
                    className="rounded-lg border border-gray-700 hover:border-cyan-400 transition-colors cursor-pointer w-full h-48 object-cover"
                  />
                ))}
              </div>
            </div>
          )}

          {/* 功能特性 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {featuresList.length > 0 ? (
              featuresList.map((feature, index) => (
                <div key={index} className="cyber-card rounded-lg p-6 text-center hover:border-cyan-400/50 transition-all">
                  <Zap className="w-10 h-10 text-cyan-400 mx-auto mb-3" />
                  <h3 className="font-bold text-white mb-1">{feature}</h3>
                </div>
              ))
            ) : (
              featuresData.map((feature, index) => (
                <div key={index} className="cyber-card rounded-lg p-6 text-center hover:border-cyan-400/50 transition-all">
                  <feature.icon className="w-10 h-10 text-cyan-400 mx-auto mb-3" />
                  <h3 className="font-bold text-white mb-1">{feature.title}</h3>
                  <p className="text-gray-400 text-sm">{feature.desc}</p>
                </div>
              ))
            )}
          </div>

          {/* 广告位 */}
          {toolDetailBannerAd?.active && (
            <div className="my-8">
              <div className="cyber-card rounded-lg p-4 flex items-center justify-center">
                <div 
                  className="text-center w-full"
                  dangerouslySetInnerHTML={{ __html: toolDetailBannerAd.code }}
                />
                {!toolDetailBannerAd.code && (
                  <div className="text-gray-500 text-sm flex items-center justify-center space-x-2">
                    <span className="w-20 h-12 border border-dashed border-pink-500 rounded flex items-center justify-center text-pink-500">728×90</span>
                    <span>工具详情页横幅广告位</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* 优缺点 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
            <div className="cyber-card rounded-xl p-6">
              <h2 className="font-cyber text-xl font-bold text-white mb-6 flex items-center">
                <CheckCircle className="w-6 h-6 text-green-400 mr-2" />
                优点
              </h2>
              <ul className="space-y-3">
                {prosList.map((pro, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{pro}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="cyber-card rounded-xl p-6">
              <h2 className="font-cyber text-xl font-bold text-white mb-6 flex items-center">
                <XCircle className="w-6 h-6 text-red-400 mr-2" />
                缺点
              </h2>
              <ul className="space-y-3">
                {consList.map((con, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <XCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 使用场景 */}
          {useCasesList.length > 0 && (
            <div className="cyber-card rounded-xl p-6 mb-8">
              <h2 className="font-cyber text-xl font-bold text-white mb-4 flex items-center">
                <Play className="w-6 h-6 text-purple-400 mr-2" />
                适用场景
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {useCasesList.map((useCase, i) => (
                  <div key={i} className="p-4 bg-gray-800/50 rounded-lg border border-gray-700">
                    <p className="text-gray-300">{useCase}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 详细介绍 */}
          {tool.long_description && (
            <div className="cyber-card rounded-xl p-6 mb-8">
              <h2 className="font-cyber text-xl font-bold text-white mb-4 flex items-center">
                <BookOpen className="w-6 h-6 text-blue-400 mr-2" />
                详细介绍
              </h2>
              <div 
                className="text-gray-300 leading-relaxed prose prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: tool.long_description }}
              />
            </div>
          )}

          {/* 教程 */}
          {tutorialsList.length > 0 && (
            <div className="cyber-card rounded-xl p-6 mb-8">
              <h2 className="font-cyber text-xl font-bold text-white mb-4 flex items-center">
                <BookOpen className="w-6 h-6 text-green-400 mr-2" />
                相关教程
              </h2>
              <div className="space-y-3">
                {tutorialsList.map((tutorial, i) => (
                  <a
                    key={i}
                    href={tutorial.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors group"
                  >
                    <span className="text-gray-300 group-hover:text-cyan-400 transition-colors">
                      {tutorial.title}
                    </span>
                    <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-cyan-400 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* 工具详情 */}
          <div className="cyber-card rounded-xl p-6 mb-8">
            <h2 className="font-cyber text-xl font-bold text-white mb-6 flex items-center">
              <Award className="w-6 h-6 text-yellow-400 mr-2" />
              工具详情
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-700">
                  <span className="text-gray-400">工具名称</span>
                  <span className="text-white font-medium">{tool.name}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-700">
                  <span className="text-gray-400">所属分类</span>
                  <span className="text-white font-medium">{tool.category_name || '未分类'}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-700">
                  <span className="text-gray-400">官方网站</span>
                  <a href={tool.official_website || tool.url} target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 flex items-center">
                    <Globe className="w-4 h-4 mr-1" />
                    访问
                  </a>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-700">
                  <span className="text-gray-400">价格方案</span>
                  <span className="text-white font-medium">
                    {tool.pricing ? pricingLabels[tool.pricing] || tool.pricing : '未知'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-gray-400">是否精选</span>
                  <span className={tool.featured ? 'text-yellow-400' : 'text-gray-500'}>
                    {tool.featured ? '是' : '否'}
                  </span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-700">
                  <span className="text-gray-400">评分</span>
                  <div className="flex items-center gap-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          className={`w-5 h-5 ${star <= Math.round(tool.rating || 4.5) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-700'}`} 
                        />
                      ))}
                    </div>
                    <span className="text-yellow-400 font-bold">{tool.rating || 4.5}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-700">
                  <span className="text-gray-400">用户评价</span>
                  <span className="text-white font-medium">{tool.rating_count || 0} 条</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-700">
                  <span className="text-gray-400">浏览次数</span>
                  <span className="text-white font-medium">{tool.view_count || 0}+</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-700">
                  <span className="text-gray-400">更新时间</span>
                  <span className="text-gray-400 text-sm">
                    {tool.updated_at ? new Date(tool.updated_at).toLocaleDateString() : '未知'}
                  </span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-gray-400">推荐指数</span>
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 替代工具 */}
          {alternativesList.length > 0 && (
            <div className="cyber-card rounded-xl p-6 mb-8">
              <h2 className="font-cyber text-xl font-bold text-white mb-4 flex items-center">
                <Zap className="w-6 h-6 text-cyan-400 mr-2" />
                替代工具
              </h2>
              <div className="space-y-3">
                {alternativesList.map((alt, i) => (
                  <a
                    key={i}
                    href={alt.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-colors group"
                  >
                    <span className="text-gray-300 group-hover:text-cyan-400 transition-colors">
                      {alt.name}
                    </span>
                    <ExternalLink className="w-4 h-4 text-gray-500 group-hover:text-cyan-400 transition-colors" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* 同类工具推荐 */}
          {relatedTools.length > 0 && (
            <div className="cyber-card rounded-xl p-6 mb-8">
              <h2 className="font-cyber text-xl font-bold text-white mb-6">
                <Zap className="w-6 h-6 text-cyan-400 inline mr-2" />
                同类工具推荐
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {relatedTools.map((relatedTool) => (
                  <a
                    key={relatedTool.id}
                    href={`/tool/${relatedTool.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-4 bg-gray-800/50 rounded-lg hover:bg-gray-800 transition-all hover:border-cyan-400/50 cursor-pointer border border-transparent block"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-400/20 to-purple-500/20 flex items-center justify-center flex-shrink-0">
                        {relatedTool.icon ? (
                          <img src={relatedTool.icon} alt={relatedTool.name} className="w-8 h-8 rounded" />
                        ) : (
                          <span className="text-xl font-bold text-cyan-400">
                            {relatedTool.name.charAt(0)}
                          </span>
                        )}
                      </div>
                      <div>
                        <h3 className="font-medium text-white group-hover:text-cyan-400 transition-colors">
                          {relatedTool.name}
                        </h3>
                        <p className="text-gray-500 text-sm line-clamp-1">{relatedTool.description}</p>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8">
            <Link
              to="/tools"
              className="inline-flex items-center text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              返回工具列表
            </Link>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ToolDetailPage;
