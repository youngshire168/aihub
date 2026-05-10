import { useState } from 'react';
import { Search, Check, X, FileText, Loader2, Send, RefreshCw, Eye, Edit3, Globe, Clock, ExternalLink } from 'lucide-react';
import { api } from '../../api';

interface NewsArticle {
  id: number;
  title: string;
  summary: string;
  content: string;
  source: string;
  url: string;
  publishedAt: string;
  category: string;
  relevance?: number;
}

interface GeneratedArticle {
  title: string;
  slug: string;
  summary: string;
  content: string;
  category_id: number;
  source_ids: number[];
  source_titles: string[];
  originality_score: number;
  cover_image: string;
}

const ArticleGenerator = () => {
  const [keyword, setKeyword] = useState('');
  const [searchResults, setSearchResults] = useState<NewsArticle[]>([]);
  const [selectedArticles, setSelectedArticles] = useState<NewsArticle[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedArticle, setGeneratedArticle] = useState<GeneratedArticle | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedContent, setEditedContent] = useState('');
  const [editedTitle, setEditedTitle] = useState('');
  const [editedSummary, setEditedSummary] = useState('');
  const [isPublishing, setIsPublishing] = useState(false);
  const [publishSuccess, setPublishSuccess] = useState(false);
  const [step, setStep] = useState<'search' | 'select' | 'generate' | 'edit' | 'preview'>('search');
  const [searchStats, setSearchStats] = useState<{ count: number; timestamp: string } | null>(null);

  const handleSearch = async () => {
    if (!keyword.trim()) return;
    
    setIsSearching(true);
    try {
      const response = await fetch(`/api/news/search?keyword=${encodeURIComponent(keyword)}&limit=10`);
      const data = await response.json();
      
      if (data && data.articles !== undefined) {
        setSearchResults(data.articles || []);
        setSearchStats({ count: data.count || 0, timestamp: data.timestamp || new Date().toISOString() });
        setStep('select');
      } else {
        alert('搜索失败，请稍后重试');
      }
    } catch (error) {
      console.error('搜索失败:', error);
      alert('搜索失败，请稍后重试');
    } finally {
      setIsSearching(false);
    }
  };

  const toggleArticleSelection = (article: NewsArticle) => {
    setSelectedArticles(prev => {
      const isSelected = prev.some(a => a.id === article.id);
      if (isSelected) {
        return prev.filter(a => a.id !== article.id);
      } else {
        return [...prev, article];
      }
    });
  };

  const handleGenerate = async () => {
    if (selectedArticles.length < 2) {
      alert('请至少选择2篇文章作为参考');
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch('/api/articles/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sourceIds: selectedArticles.map(a => a.id),
          keyword: keyword,
        }),
      });
      
      const data = await response.json();
      
      if (data.success) {
        setGeneratedArticle(data.generated);
        setEditedTitle(data.generated.title);
        setEditedSummary(data.generated.summary);
        setEditedContent(data.generated.content);
        setStep('edit');
      } else {
        alert(data.error || '生成失败');
      }
    } catch (error) {
      console.error('生成失败:', error);
      alert('生成失败，请稍后重试');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveEdit = () => {
    if (generatedArticle) {
      setGeneratedArticle({
        ...generatedArticle,
        title: editedTitle,
        summary: editedSummary,
        content: editedContent,
      });
      setIsEditing(false);
    }
  };

  const handlePublish = async () => {
    if (!generatedArticle) return;

    setIsPublishing(true);
    try {
      await api.createArticle({
        title: editedTitle,
        slug: generatedArticle.slug,
        summary: editedSummary,
        content: editedContent,
        category_id: generatedArticle.category_id,
        author: 'Admin',
        featured: 0,
        published: 1,
      });

      setPublishSuccess(true);
      setTimeout(() => {
        handleReset();
      }, 2000);
    } catch (error) {
      console.error('发布失败:', error);
      alert('发布失败，请稍后重试');
    } finally {
      setIsPublishing(false);
    }
  };

  const handleReset = () => {
    setKeyword('');
    setSearchResults([]);
    setSelectedArticles([]);
    setGeneratedArticle(null);
    setIsEditing(false);
    setPublishSuccess(false);
    setSearchStats(null);
    setStep('search');
  };

  const handleRegenerate = () => {
    setGeneratedArticle(null);
    setStep('select');
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 60) return `${diffMins}分钟前`;
    if (diffHours < 24) return `${diffHours}小时前`;
    return `${diffDays}天前`;
  };

  return (
    <div>
      <div className="flex items-center space-x-3 mb-6">
        <Globe className="w-8 h-8 text-cyan-400" />
        <div>
          <h1 className="font-cyber text-2xl font-bold text-white">AI智能文章生成器</h1>
          <p className="text-gray-500 text-sm">全网最新资讯 · 智能伪原创 · 一键发布</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          {step === 'search' && (
            <div className="cyber-card rounded-lg p-8">
              <div className="text-center mb-8">
                <h2 className="text-xl font-bold text-white mb-2">开始创作</h2>
                <p className="text-gray-400">输入关键词搜索全网最新资讯，AI将综合多篇文章生成全新原创内容</p>
              </div>

              <div className="flex space-x-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    placeholder="输入关键词，如：AI、ChatGPT、Midjourney..."
                    className="cyber-input has-icon w-full rounded-lg"
                  />
                </div>
                <button
                  onClick={handleSearch}
                  disabled={isSearching || !keyword.trim()}
                  className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-medium rounded-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center space-x-2 shadow-lg shadow-cyan-500/25"
                >
                  {isSearching ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <Search className="w-5 h-5" />
                      <span>搜索</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-8 p-4 bg-gray-800/50 rounded-lg">
                <h3 className="text-white font-medium mb-3 flex items-center">
                  <Globe className="w-4 h-4 mr-2 text-cyan-400" />
                  功能说明
                </h3>
                <ul className="text-gray-400 text-sm space-y-2">
                  <li className="flex items-start space-x-2">
                    <span className="text-cyan-400">1.</span>
                    <span>输入关键词搜索全网最新AI相关资讯</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-cyan-400">2.</span>
                    <span>从搜索结果中选择2篇或以上文章作为参考</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-cyan-400">3.</span>
                    <span>AI将综合多篇内容，生成90%+原创度的新文章</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-cyan-400">4.</span>
                    <span>编辑内容后一键发布到网站</span>
                  </li>
                </ul>
              </div>

              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
                {['AI', 'ChatGPT', 'Midjourney', 'AI视频'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setKeyword(tag)}
                    className="px-3 py-2 bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-cyan-400 rounded-lg text-sm transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 'select' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-bold text-white">选择参考文章</h2>
                  <p className="text-gray-400 text-sm">
                    已选择 {selectedArticles.length} 篇 · 
                    {searchStats && (
                      <span className="ml-2">
                        找到 {searchStats.count} 篇相关资讯 · 
                        <span className="text-cyan-400 ml-1">{formatTimeAgo(searchStats.timestamp)}</span>
                      </span>
                    )}
                  </p>
                </div>
                <div className="flex space-x-2">
                  <button onClick={handleReset} className="cyber-btn-outline px-4 py-2">
                    重新开始
                  </button>
                  <button
                    onClick={handleGenerate}
                    disabled={selectedArticles.length < 2 || isGenerating}
                    className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-medium rounded-lg transition-all duration-300 flex items-center space-x-2 shadow-lg shadow-cyan-500/25 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <FileText className="w-5 h-5" />
                    )}
                    <span>{isGenerating ? '生成中...' : '开始生成'}</span>
                  </button>
                </div>
              </div>

              <div className="flex space-x-3 mb-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    type="text"
                    value={keyword}
                    onChange={(e) => setKeyword(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                    placeholder="修改关键词搜索更多文章..."
                    className="cyber-input has-icon w-full rounded-lg"
                  />
                </div>
                <button
                  onClick={handleSearch}
                  disabled={isSearching}
                  className="px-6 py-2 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors"
                >
                  {isSearching ? <Loader2 className="w-5 h-5 animate-spin" /> : '搜索'}
                </button>
              </div>

              <div className="cyber-card rounded-lg overflow-hidden">
                {searchResults.length === 0 ? (
                  <div className="p-8 text-center text-gray-500">
                    未找到相关文章，请尝试其他关键词
                  </div>
                ) : (
                  <div className="divide-y divide-gray-800">
                    {searchResults.map((article) => {
                      const isSelected = selectedArticles.some(a => a.id === article.id);
                      return (
                        <div
                          key={article.id}
                          onClick={() => toggleArticleSelection(article)}
                          className={`p-4 cursor-pointer transition-all ${
                            isSelected
                              ? 'bg-cyan-400/10 border-l-4 border-cyan-400'
                              : 'hover:bg-gray-800/50'
                          }`}
                        >
                          <div className="flex items-start space-x-3">
                            <div
                              className={`w-6 h-6 rounded flex items-center justify-center flex-shrink-0 mt-0.5 ${
                                isSelected
                                  ? 'bg-cyan-400 text-gray-900'
                                  : 'border-2 border-gray-600'
                              }`}
                            >
                              {isSelected && <Check className="w-4 h-4" />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="text-white font-medium">{article.title}</h3>
                              <p className="text-gray-500 text-sm mt-1 line-clamp-2">{article.summary}</p>
                              <div className="flex items-center space-x-4 mt-2 text-xs text-gray-500">
                                <span className="flex items-center">
                                  <Globe className="w-3 h-3 mr-1" />
                                  {article.source}
                                </span>
                                <span className="flex items-center">
                                  <Clock className="w-3 h-3 mr-1" />
                                  {formatTimeAgo(article.publishedAt)}
                                </span>
                                <span className="bg-cyan-400/20 text-cyan-400 px-2 py-0.5 rounded">
                                  {article.category}
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {(step === 'edit' || step === 'preview') && generatedArticle && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-lg font-bold text-white">
                    {step === 'edit' ? '编辑文章' : '预览文章'}
                  </h2>
                  <p className="text-gray-400 text-sm flex items-center space-x-2">
                    <span>原创度：</span>
                    <span className="text-green-400 font-bold">{generatedArticle.originality_score}%</span>
                    <span className="text-gray-500">（基于 {selectedArticles.length} 篇参考文章）</span>
                  </p>
                </div>
                <div className="flex space-x-2">
                  {step === 'edit' && (
                    <>
                      <button
                        onClick={() => setStep('preview')}
                        className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors flex items-center space-x-2"
                      >
                        <Eye className="w-4 h-4" />
                        <span>预览</span>
                      </button>
                      <button
                        onClick={() => setIsEditing(!isEditing)}
                        className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors flex items-center space-x-2"
                      >
                        <Edit3 className="w-4 h-4" />
                        <span>{isEditing ? '取消编辑' : '编辑'}</span>
                      </button>
                    </>
                  )}
                  {step === 'preview' && (
                    <button
                      onClick={() => setStep('edit')}
                      className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors flex items-center space-x-2"
                    >
                      <Edit3 className="w-4 h-4" />
                      <span>返回编辑</span>
                    </button>
                  )}
                  <button
                    onClick={handleRegenerate}
                    className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white font-medium rounded-lg transition-colors flex items-center space-x-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    <span>重新生成</span>
                  </button>
                </div>
              </div>

              <div className="cyber-card rounded-lg p-6">
                {step === 'edit' && isEditing ? (
                  <div className="space-y-4">
                    {generatedArticle.cover_image && (
                      <div className="mb-4">
                        <img
                          src={generatedArticle.cover_image}
                          alt="封面图"
                          className="w-full h-[200px] rounded-lg object-cover shadow-lg"
                        />
                      </div>
                    )}
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">文章标题</label>
                      <input
                        type="text"
                        value={editedTitle}
                        onChange={(e) => setEditedTitle(e.target.value)}
                        className="cyber-input w-full rounded"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">文章摘要</label>
                      <textarea
                        value={editedSummary}
                        onChange={(e) => setEditedSummary(e.target.value)}
                        className="cyber-textarea w-full rounded"
                        rows={2}
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-1">文章内容</label>
                      <textarea
                        value={editedContent}
                        onChange={(e) => setEditedContent(e.target.value)}
                        className="cyber-textarea w-full rounded font-mono"
                        rows={15}
                      />
                    </div>
                    <button onClick={handleSaveEdit} className="w-full py-3 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-medium rounded-lg transition-all duration-300">
                      保存修改
                    </button>
                  </div>
                ) : (
                  <div>
                    {generatedArticle.cover_image && (
                      <div className="mb-4">
                        <img
                          src={generatedArticle.cover_image}
                          alt="封面图"
                          className="w-full h-[200px] rounded-lg object-cover shadow-lg"
                        />
                      </div>
                    )}
                    <h1 className="text-2xl font-bold text-white mb-4">{editedTitle}</h1>
                    <div className="text-gray-400 text-sm mb-6 pb-4 border-b border-gray-700">
                      {editedSummary}
                    </div>
                    <div
                      className="prose prose-invert max-w-none"
                      dangerouslySetInnerHTML={{ __html: editedContent }}
                    />
                  </div>
                )}
              </div>

              <div className="flex space-x-3">
                {publishSuccess ? (
                  <div className="flex-1 p-4 bg-green-400/10 border border-green-400 rounded-lg text-center text-green-400">
                    发布成功！正在跳转...
                  </div>
                ) : (
                  <button
                    onClick={handlePublish}
                    disabled={isPublishing}
                    className="flex-1 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-medium rounded-lg transition-all duration-300 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isPublishing ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      <Send className="w-5 h-5" />
                    )}
                    <span>{isPublishing ? '发布中...' : '一键发布'}</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="cyber-card rounded-lg p-4 sticky top-4">
            <h3 className="text-white font-medium mb-4 flex items-center">
              <FileText className="w-4 h-4 mr-2 text-cyan-400" />
              已选择的参考文章
            </h3>
            
            {selectedArticles.length === 0 ? (
              <div className="text-gray-500 text-sm text-center py-8">
                尚未选择文章
              </div>
            ) : (
              <div className="space-y-3">
                {selectedArticles.map((article, index) => (
                  <div key={article.id} className="bg-gray-800/50 rounded-lg p-3">
                    <div className="flex items-start space-x-2">
                      <span className="w-6 h-6 bg-cyan-400/20 text-cyan-400 rounded-full flex items-center justify-center text-xs flex-shrink-0">
                        {index + 1}
                      </span>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-white text-sm font-medium line-clamp-2">{article.title}</h4>
                        <p className="text-gray-500 text-xs mt-1 flex items-center">
                          <Globe className="w-3 h-3 mr-1" />
                          {article.source}
                        </p>
                      </div>
                      <button
                        onClick={() => toggleArticleSelection(article)}
                        className="text-gray-500 hover:text-red-400 flex-shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {selectedArticles.length >= 2 && (
              <div className="mt-4 pt-4 border-t border-gray-700">
                <div className="text-xs text-gray-500 mb-2">参考来源</div>
                <div className="text-xs text-gray-400 space-y-1">
                  {generatedArticle?.source_titles.map((title, i) => (
                    <div key={i} className="truncate">• {title}</div>
                  ))}
                </div>
              </div>
            )}

            {generatedArticle && (
              <>
                {generatedArticle.cover_image && (
                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <div className="text-xs text-gray-500 mb-2">封面图预览</div>
                    <img
                      src={generatedArticle.cover_image}
                      alt="封面图预览"
                      className="w-full h-[120px] rounded-lg object-cover shadow-lg"
                    />
                  </div>
                )}
                <div className="mt-4 pt-4 border-t border-gray-700">
                <div className="text-xs text-gray-500 mb-2">原创度评估</div>
                <div className="flex items-center space-x-2">
                  <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-green-500 to-emerald-400"
                      style={{ width: `${generatedArticle.originality_score}%` }}
                    />
                  </div>
                  <span className="text-green-400 text-sm font-bold">
                    {generatedArticle.originality_score}%
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  内容已通过深度改写和整合算法处理
                </p>
              </div>
              </>
            )}

            <div className="mt-4 pt-4 border-t border-gray-700">
              <div className="text-xs text-gray-500 mb-2">使用提示</div>
              <ul className="text-xs text-gray-400 space-y-1">
                <li>• 搜索关键词越精确，匹配度越高</li>
                <li>• 选择3篇以上文章效果更好</li>
                <li>• 生成后可自由编辑内容</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleGenerator;
