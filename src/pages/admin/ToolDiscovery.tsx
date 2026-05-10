import { useState, useEffect } from 'react';
import { Search, Plus, ExternalLink, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { useStore } from '../../store';
import { api } from '../../api';

const ToolDiscoveryPage = () => {
  const { setTools, tools: existingTools, toolCategories, setToolCategories } = useStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [discoveredTools, setDiscoveredTools] = useState<any[]>([]);
  const [existingToolNames, setExistingToolNames] = useState<Set<string>>(new Set());
  const [toolsLoaded, setToolsLoaded] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      if (existingTools.length === 0) {
        try {
          const allTools = await api.getTools();
          setTools(allTools);
        } catch (error) {
          console.error('加载工具失败:', error);
        }
      }
      if (toolCategories.length === 0) {
        try {
          const categories = await api.getToolCategories();
          setToolCategories(categories);
        } catch (error) {
          console.error('加载分类失败:', error);
        }
      }
      const names = new Set(existingTools.map((t: any) => t.name.toLowerCase()));
      setExistingToolNames(names);
      setToolsLoaded(true);
    };
    loadData();
  }, [existingTools, setTools, toolCategories, setToolCategories]);

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      alert('请输入搜索关键词');
      return;
    }

    if (!toolsLoaded) {
      alert('工具数据加载中，请稍候...');
      return;
    }

    setLoading(true);
    try {
      const response = await fetch('http://localhost:3001/api/discover-tools', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          query: searchQuery,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        
        const markedTools = data.map((tool: any) => {
          return {
            ...tool,
            isExisting: existingToolNames.has(tool.name.toLowerCase())
          };
        });

        const sortedTools = markedTools.sort((a, b) => {
          if (a.isExisting === b.isExisting) return 0;
          return a.isExisting ? 1 : -1;
        });

        setDiscoveredTools(sortedTools);

        if (data.length === 0) {
          alert('未找到相关AI工具');
        }
      } else {
        setDiscoveredTools([]);
      }
    } catch (error) {
      console.error('搜索失败:', error);
      setDiscoveredTools([]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTool = async (tool: any) => {
    try {
      let categoryId = 1;
      
      if (tool.category && toolCategories.length > 0) {
        const matchedCategory = toolCategories.find(cat => 
          cat.name.includes(tool.category) || tool.category.includes(cat.name)
        );
        if (matchedCategory) {
          categoryId = matchedCategory.id;
        }
      }

      const toolData = {
        category_id: categoryId,
        name: tool.name,
        slug: tool.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
        description: tool.description || '暂无描述',
        url: tool.url,
        icon: tool.icon || '',
        featured: 0,
        sort_order: 0,
      };

      const response = await fetch('http://localhost:3001/api/tools', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(toolData),
      });

      if (response.ok) {
        const added = await response.json();
        
        setDiscoveredTools(prev => prev.map(t => 
          t.id === tool.id ? { ...t, isExisting: true } : t
        ));
        
        const allTools = await api.getTools();
        setTools(allTools);
        
        const updatedNames = new Set(existingToolNames);
        updatedNames.add(tool.name.toLowerCase());
        setExistingToolNames(updatedNames);
        
        alert(`工具 "${tool.name}" 添加成功！`);
      } else {
        const error = await response.json();
        alert(`添加失败: ${error.error || '未知错误'}`);
      }
    } catch (error) {
      console.error('添加工具失败:', error);
      alert('添加失败，请稍后重试');
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <Search className="w-8 h-8 text-cyan-400" />
          <h1 className="font-cyber text-2xl font-bold text-white">AI工具发现</h1>
        </div>
      </div>

      <div className="cyber-card rounded-lg p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="输入工具名称或关键词..."
              className="cyber-input has-icon pr-4 py-2 w-full rounded"
            />
          </div>

          <button
            onClick={handleSearch}
            disabled={loading}
            className="cyber-btn px-6 py-3 flex items-center space-x-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>搜索中...</span>
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                <span>搜索</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-4 text-gray-400 text-sm space-y-1">
          <p>💡 支持按分类名称搜索，如输入"图片"可搜索AI图片处理相关的所有工具</p>
          <p>💡 支持按工具名称搜索，如输入"ChatGPT"可搜索该工具的详细信息</p>
          <p>💡 搜索结果中"新"标记的工具表示系统中暂无，可一键添加</p>
        </div>
      </div>

      {discoveredTools.length > 0 && (
        <div className="cyber-card rounded-lg p-6">
          <h2 className="font-cyber text-lg font-bold text-white mb-4">
            找到 {discoveredTools.length} 个工具
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {discoveredTools.map((tool) => (
              <div
                key={tool.id}
                className={`border rounded-lg p-4 transition-all hover:shadow-lg ${
                  tool.isExisting 
                    ? 'border-gray-700 hover:border-gray-600' 
                    : 'border-gray-800 hover:border-cyan-400/50 hover:shadow-cyan-400/10'
                }`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    {tool.icon ? (
                      <img
                        src={tool.icon}
                        alt={tool.name}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-400/20 to-purple-500/20 flex items-center justify-center">
                        <span className="text-xl font-bold text-cyan-400">
                          {tool.name.charAt(0)}
                        </span>
                      </div>
                    )}
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="font-medium text-white">{tool.name}</h3>
                        {tool.isExisting ? (
                          <span className="text-xs bg-gray-700/50 text-gray-400 px-2 py-0.5 rounded">
                            已有
                          </span>
                        ) : (
                          <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded">
                            新
                          </span>
                        )}
                      </div>
                      {tool.category && (
                        <span className="text-xs text-gray-500">{tool.category}</span>
                      )}
                    </div>
                  </div>

                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-cyan-400 transition-colors"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                </div>

                <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                  {tool.description || '暂无描述'}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 truncate max-w-[150px]" title={tool.url}>
                    {tool.url}
                  </span>

                  {!tool.isExisting && (
                    <button
                      onClick={() => handleAddTool(tool)}
                      className="cyber-btn-outline flex items-center space-x-1 text-sm ml-2"
                    >
                      <Plus className="w-4 h-4" />
                      <span>添加</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {!loading && discoveredTools.length === 0 && searchQuery && (
        <div className="cyber-card rounded-lg p-12 text-center">
          <AlertCircle className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <p className="text-gray-400">未找到相关工具</p>
          <p className="text-gray-500 text-sm mt-2">请尝试其他关键词</p>
        </div>
      )}

      {!searchQuery && (
        <div className="cyber-card rounded-lg p-12 text-center">
          <Search className="w-16 h-16 text-cyan-400/30 mx-auto mb-4" />
          <p className="text-gray-400">输入关键词开始搜索</p>
          <p className="text-gray-500 text-sm mt-2">支持搜索最新最热的AI工具信息</p>
        </div>
      )}
    </div>
  );
};

export default ToolDiscoveryPage;
