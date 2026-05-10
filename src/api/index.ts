const API_BASE = '/api';

const fetchAPI = async (endpoint: string, options: RequestInit = {}) => {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
    },
    ...options,
  });
  if (!response.ok) {
    throw new Error('API request failed');
  }
  return response.json();
};

export const api = {
  getToolCategories: () => fetchAPI('/tool-categories'),
  createToolCategory: (data: any) => fetchAPI('/tool-categories', { method: 'POST', body: JSON.stringify(data) }),
  updateToolCategory: (id: number, data: any) => fetchAPI(`/tool-categories/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteToolCategory: (id: number) => fetchAPI(`/tool-categories/${id}`, { method: 'DELETE' }),

  getTools: (categoryId?: number, search?: string) => {
    let url = '/tools';
    const params = [];
    if (categoryId) params.push(`category_id=${categoryId}`);
    if (search) params.push(`search=${encodeURIComponent(search)}`);
    if (params.length > 0) url += '?' + params.join('&');
    return fetchAPI(url);
  },
  getTool: (id: number) => fetchAPI(`/tools/${id}`),
  createTool: (data: any) => fetchAPI('/tools', { method: 'POST', body: JSON.stringify(data) }),
  updateTool: (id: number, data: any) => fetchAPI(`/tools/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteTool: (id: number) => fetchAPI(`/tools/${id}`, { method: 'DELETE' }),

  getAdSlots: () => fetchAPI('/ad-slots'),
  updateAdSlot: (id: number, data: any) => fetchAPI(`/ad-slots/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  getArticleCategories: () => fetchAPI('/article-categories'),
  createArticleCategory: (data: any) => fetchAPI('/article-categories', { method: 'POST', body: JSON.stringify(data) }),
  updateArticleCategory: (id: number, data: any) => fetchAPI(`/article-categories/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteArticleCategory: (id: number) => fetchAPI(`/article-categories/${id}`, { method: 'DELETE' }),

  getArticles: (categoryId?: number, featured?: boolean) => {
    let url = '/articles';
    const params = [];
    if (categoryId) params.push(`category_id=${categoryId}`);
    if (featured) params.push('featured=1');
    if (params.length > 0) url += '?' + params.join('&');
    return fetchAPI(url);
  },
  getArticle: (id: number) => fetchAPI(`/articles/${id}`),
  createArticle: (data: any) => fetchAPI('/articles', { method: 'POST', body: JSON.stringify(data) }),
  updateArticle: (id: number, data: any) => fetchAPI(`/articles/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteArticle: (id: number) => fetchAPI(`/articles/${id}`, { method: 'DELETE' }),
  searchArticles: (keyword: string, limit?: number) => {
    let url = '/articles/search';
    const params = [];
    if (keyword) params.push(`keyword=${encodeURIComponent(keyword)}`);
    if (limit) params.push(`limit=${limit}`);
    if (params.length > 0) url += '?' + params.join('&');
    return fetchAPI(url);
  },
  generateArticle: (data: { sourceIds: number[], keyword: string, customTopic?: string }) => 
    fetchAPI('/articles/generate', { method: 'POST', body: JSON.stringify(data) }),
};
