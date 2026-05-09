import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Zap, ChevronRight, ExternalLink, ArrowLeft } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { api } from '../api';

const ToolDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [tool, setTool] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTool = async () => {
      try {
        if (id) {
          const data = await api.getTool(parseInt(id));
          setTool(data);
        }
      } catch (error) {
        console.error('Failed to fetch tool:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchTool();
  }, [id]);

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

  return (
    <>
      <SEO
        title={tool.name}
        description={tool.description}
        keywords={`AI工具,${tool.name},${tool.category_name || 'AI软件'}`}
      />
      
      <div className="min-h-screen cyber-grid-bg">
        <div className="scan-line" />
        <Header />

        <main className="container mx-auto px-4 py-8">
          <nav className="flex items-center space-x-2 text-sm text-gray-400 mb-6">
            <Link to="/" className="hover:text-cyan-400 transition-colors">首页</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/tools" className="hover:text-cyan-400 transition-colors">AI工具</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-cyan-400">{tool.name}</span>
          </nav>

          <div className="cyber-card rounded-lg p-8 mb-8">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="flex-shrink-0">
                {tool.icon ? (
                  <img
                    src={tool.icon}
                    alt={tool.name}
                    className="w-24 h-24 rounded-lg bg-gradient-to-br from-cyan-400/20 to-purple-500/20 p-4"
                  />
                ) : (
                  <div className="w-24 h-24 rounded-lg bg-gradient-to-br from-cyan-400/20 to-purple-500/20 flex items-center justify-center">
                    <span className="text-4xl font-bold text-cyan-400">
                      {tool.name.charAt(0)}
                    </span>
                  </div>
                )}
              </div>
              
              <div className="flex-1">
                <h1 className="font-cyber text-3xl font-bold text-white mb-2">
                  {tool.name}
                </h1>
                {tool.category_name && (
                  <span className="cyber-badge mb-3 inline-block">
                    {tool.category_name}
                  </span>
                )}
                <p className="text-gray-400 mb-4">{tool.description}</p>
                <a
                  href={tool.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cyber-btn inline-flex items-center space-x-2"
                >
                  <span>访问网站</span>
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          <Link
            to="/tools"
            className="inline-flex items-center text-gray-400 hover:text-cyan-400 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            返回工具列表
          </Link>
        </main>

        <Footer />
      </div>
    </>
  );
};

export default ToolDetailPage;
