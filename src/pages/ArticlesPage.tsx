import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Zap, ChevronRight, FileText } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ArticleCard from '../components/ArticleCard';
import SEO from '../components/SEO';
import { api } from '../api';
import { useStore } from '../store';

const ArticlesPage = () => {
  const { categoryId } = useParams<{ categoryId?: string }>();
  const { articleCategories, setArticleCategories, articles, setArticles, adSlots } = useStore();
  const [loading, setLoading] = useState(true);
  
  const articleBannerAd = adSlots.find((s: any) => s.position === 'article-page-banner');
  const articleSquareAd = adSlots.find((s: any) => s.position === 'article-page-square');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [categories, articlesData] = await Promise.all([
          api.getArticleCategories(),
          api.getArticles(),
        ]);
        setArticleCategories(categories);
        setArticles(articlesData);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [setArticleCategories, setArticles]);

  const filteredArticles = categoryId
    ? articles.filter((a: any) => {
        const category = articleCategories.find((c: any) => c.slug === categoryId);
        return category ? a.category_id === category.id : true;
      })
    : articles;

  const currentCategory = articleCategories.find((c: any) => c.slug === categoryId);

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
        title={currentCategory ? `${currentCategory.name} - 资讯` : 'AI资讯'}
        description={currentCategory?.description || '浏览AI新闻、技术交流和疑难解答'}
        keywords="AI新闻,AI技术,AI教程,人工智能"
      />
      
      <div className="min-h-screen cyber-grid-bg">
        <div className="scan-line" />
        <Header />

        <main className="container mx-auto px-4 py-8">
          <nav className="flex items-center space-x-2 text-sm text-gray-400 mb-6">
            <Link to="/" className="hover:text-cyan-400 transition-colors">首页</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/articles" className="hover:text-cyan-400 transition-colors">资讯文章</Link>
            {currentCategory && (
              <>
                <ChevronRight className="w-4 h-4" />
                <span className="text-cyan-400">{currentCategory.name}</span>
              </>
            )}
          </nav>

          {articleBannerAd?.active && (
            <div className="mb-6">
              <div className="cyber-card rounded-lg p-4 flex items-center justify-center">
                <div 
                  className="text-center w-full"
                  dangerouslySetInnerHTML={{ __html: articleBannerAd.code }}
                />
                {!articleBannerAd.code && (
                  <div className="text-gray-500 text-sm flex items-center justify-center space-x-2">
                    <span className="w-20 h-12 border border-dashed border-pink-500 rounded flex items-center justify-center text-pink-500">728×90</span>
                    <span>资讯页横幅广告位</span>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="lg:w-64 flex-shrink-0">
              <div className="space-y-4">
                {articleSquareAd?.active && (
                  <div className="cyber-card rounded-lg p-4">
                    <div 
                      className="text-center"
                      dangerouslySetInnerHTML={{ __html: articleSquareAd.code }}
                    />
                    {!articleSquareAd.code && (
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
                    <FileText className="w-5 h-5 text-cyan-400" />
                    <h3 className="font-cyber text-sm font-bold text-white">文章分类</h3>
                  </div>
                  
                  <ul className="space-y-2">
                    <li>
                      <Link
                        to="/articles"
                        className={`block px-3 py-2 rounded transition-colors ${
                          !categoryId
                            ? 'bg-cyan-400/20 text-cyan-400'
                            : 'text-gray-400 hover:bg-cyan-400/10 hover:text-cyan-400'
                        }`}
                      >
                        全部文章
                      </Link>
                    </li>
                    {articleCategories.map((category: any) => (
                      <li key={category.id}>
                        <Link
                          to={`/articles/${category.slug}`}
                          className={`block px-3 py-2 rounded transition-colors ${
                            categoryId === category.slug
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
                        {filteredArticles.length} 篇文章
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="text-cyan-400">全部文章</span>
                      <span className="text-gray-500 text-lg ml-2">/</span>
                      <span className="text-gray-400 text-lg ml-2">
                        {filteredArticles.length} 篇文章
                      </span>
                    </>
                  )}
                </h1>
                {currentCategory?.description && (
                  <p className="text-gray-400 mt-2">{currentCategory.description}</p>
                )}
              </div>

              {filteredArticles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredArticles.map((article: any) => (
                    <ArticleCard key={article.id} article={article} />
                  ))}
                </div>
              ) : (
                <div className="cyber-card rounded-lg p-12 text-center">
                  <FileText className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <p className="text-gray-400">暂无文章</p>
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

export default ArticlesPage;
