import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Zap, ChevronRight, Calendar, Eye, ArrowLeft, Share2 } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { api } from '../api';
import { useStore } from '../store';

const ArticleDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const { articleCategories, adSlots } = useStore();
  const [article, setArticle] = useState<any>(null);
  const [relatedArticles, setRelatedArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const articleDetailBannerAd = adSlots.find((s: any) => s.position === 'article-detail-banner');
  const articleDetailSquareAd = adSlots.find((s: any) => s.position === 'article-detail-square');

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        if (id) {
          const data = await api.getArticle(parseInt(id));
          setArticle(data);
          
          if (data?.category_id) {
            const allArticles = await api.getArticles(data.category_id);
            setRelatedArticles(allArticles.filter((a: any) => a.id !== data.id).slice(0, 3));
          }
        }
      } catch (error) {
        console.error('Failed to fetch article:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchArticle();
  }, [id]);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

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

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center cyber-grid-bg">
        <div className="text-center">
          <Zap className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">文章不存在</p>
          <Link to="/articles" className="cyber-btn-outline mt-4 inline-block">
            返回文章列表
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <SEO
        title={article.title}
        description={article.summary}
        keywords={`AI资讯,${article.category_name || 'AI'},${article.title}`}
        ogImage={article.cover_image}
        article={{
          publishedTime: article.created_at,
          author: article.author,
          category: article.category_name || 'AI资讯'
        }}
      />
      
      <div className="min-h-screen cyber-grid-bg">
        <div className="scan-line" />
        <Header />

        <main className="container mx-auto px-4 py-8">
          <nav className="flex items-center space-x-2 text-sm text-gray-400 mb-6">
            <Link to="/" className="hover:text-cyan-400 transition-colors">首页</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/articles" className="hover:text-cyan-400 transition-colors">资讯文章</Link>
            {article.category_name && (
              <>
                <ChevronRight className="w-4 h-4" />
                <Link to={`/articles/${article.category_slug || ''}`} className="hover:text-cyan-400">
                  {article.category_name}
                </Link>
              </>
            )}
            <ChevronRight className="w-4 h-4" />
            <span className="text-cyan-400 truncate max-w-[200px]">{article.title}</span>
          </nav>

          <article className="max-w-4xl mx-auto">
            <header className="mb-8">
              {article.category_name && (
                <span className="cyber-badge mb-3 inline-block">
                  {article.category_name}
                </span>
              )}
              <h1 className="font-cyber text-3xl md:text-4xl font-bold text-white mb-4">
                {article.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
                <span className="flex items-center space-x-2">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(article.created_at)}</span>
                </span>
                <span className="flex items-center space-x-2">
                  <Eye className="w-4 h-4" />
                  <span>{article.view_count} 阅读</span>
                </span>
                <span className="text-cyan-400">{article.author}</span>
                <button className="flex items-center space-x-2 hover:text-cyan-400 transition-colors">
                  <Share2 className="w-4 h-4" />
                  <span>分享</span>
                </button>
              </div>
            </header>

            {article.cover_image && (
              <div className="mb-8 rounded-lg overflow-hidden">
                <img
                  src={article.cover_image}
                  alt={article.title}
                  className="w-full h-auto"
                  loading="eager"
                />
              </div>
            )}

            <div 
              className="prose prose-invert max-w-none cyber-card rounded-lg p-8"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />
          </article>

          {articleDetailBannerAd?.active && (
            <div className="mt-8">
              <div className="cyber-card rounded-lg p-4 flex items-center justify-center">
                <div 
                  className="text-center w-full"
                  dangerouslySetInnerHTML={{ __html: articleDetailBannerAd.code }}
                />
                {!articleDetailBannerAd.code && (
                  <div className="text-gray-500 text-sm flex items-center justify-center space-x-2">
                    <span className="w-20 h-12 border border-dashed border-pink-500 rounded flex items-center justify-center text-pink-500">728×90</span>
                    <span>资讯详情页横幅广告位</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {articleDetailSquareAd?.active && (
            <div className="mt-8">
              <div className="cyber-card rounded-lg p-4 flex items-center justify-center">
                <div 
                  className="text-center w-full"
                  dangerouslySetInnerHTML={{ __html: articleDetailSquareAd.code }}
                />
                {!articleDetailSquareAd.code && (
                  <div className="text-gray-500 text-sm flex items-center justify-center space-x-2">
                    <span className="w-20 h-12 border border-dashed border-pink-500 rounded flex items-center justify-center text-pink-500">728×90</span>
                    <span>资讯详情页横幅广告位2</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {relatedArticles.length > 0 && (
            <section className="mt-16">
              <h2 className="font-cyber text-xl font-bold text-white mb-6">
                <span className="text-cyan-400">//</span> 相关文章
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedArticles.map((related) => (
                  <Link
                    key={related.id}
                    to={`/article/${related.id}`}
                    className="cyber-card rounded-lg overflow-hidden group"
                  >
                    {related.cover_image && (
                      <div className="h-32 overflow-hidden">
                        <img
                          src={related.cover_image}
                          alt={related.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          loading="lazy"
                        />
                      </div>
                    )}
                    <div className="p-4">
                      <h3 className="font-medium text-white line-clamp-2 group-hover:text-cyan-400 transition-colors">
                        {related.title}
                      </h3>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}

          <div className="mt-12">
            <Link
              to="/articles"
              className="inline-flex items-center text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              返回文章列表
            </Link>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ArticleDetailPage;
