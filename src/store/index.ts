import { create } from 'zustand';

interface ToolCategory {
  id: number;
  name: string;
  slug: string;
  icon: string;
  description: string;
  sort_order: number;
}

interface Tool {
  id: number;
  category_id: number;
  name: string;
  slug: string;
  description: string;
  url: string;
  icon: string;
  featured: number;
  sort_order: number;
  category_name?: string;
}

interface Article {
  id: number;
  category_id: number;
  title: string;
  slug: string;
  summary: string;
  content: string;
  cover_image: string;
  author: string;
  view_count: number;
  featured: number;
  published: number;
  category_name?: string;
  created_at: string;
}

interface AdSlot {
  id: number;
  name: string;
  position: string;
  code: string;
  width: string;
  height: string;
  active: number;
}

interface ArticleCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  sort_order: number;
}

interface User {
  username: string;
}

interface Store {
  toolCategories: ToolCategory[];
  setToolCategories: (categories: ToolCategory[]) => void;
  tools: Tool[];
  setTools: (tools: Tool[]) => void;
  articles: Article[];
  setArticles: (articles: Article[]) => void;
  adSlots: AdSlot[];
  setAdSlots: (slots: AdSlot[]) => void;
  articleCategories: ArticleCategory[];
  setArticleCategories: (categories: ArticleCategory[]) => void;
  loading: boolean;
  setLoading: (loading: boolean) => void;
  user: User | null;
  setUser: (user: User | null) => void;
  isLoggedIn: () => boolean;
  logout: () => void;
}

export const useStore = create<Store>((set, get) => ({
  toolCategories: [],
  setToolCategories: (categories) => set({ toolCategories: categories }),
  tools: [],
  setTools: (tools) => set({ tools }),
  articles: [],
  setArticles: (articles) => set({ articles }),
  adSlots: [],
  setAdSlots: (slots) => set({ adSlots: slots }),
  articleCategories: [],
  setArticleCategories: (categories) => set({ articleCategories: categories }),
  loading: false,
  setLoading: (loading) => set({ loading }),
  user: null,
  setUser: (user) => set({ user }),
  isLoggedIn: () => get().user !== null,
  logout: () => set({ user: null }),
}));
