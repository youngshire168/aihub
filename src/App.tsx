import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ToolsPage from './pages/ToolsPage';
import ToolDetailPage from './pages/ToolDetailPage';
import ArticlesPage from './pages/ArticlesPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import AdminLayout from './components/admin/AdminLayout';
import LoginPage from './pages/admin/LoginPage';
import AdminDashboard from './pages/admin/Dashboard';
import AdminToolCategories from './pages/admin/ToolCategories';
import AdminTools from './pages/admin/Tools';
import AdminAds from './pages/admin/Ads';
import AdminArticleCategories from './pages/admin/ArticleCategories';
import AdminArticles from './pages/admin/Articles';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tools/:categoryId?" element={<ToolsPage />} />
        <Route path="/tool/:id" element={<ToolDetailPage />} />
        <Route path="/articles/:categoryId?" element={<ArticlesPage />} />
        <Route path="/article/:id" element={<ArticleDetailPage />} />
        <Route path="/admin/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="categories" element={<AdminToolCategories />} />
          <Route path="tools" element={<AdminTools />} />
          <Route path="ads" element={<AdminAds />} />
          <Route path="article-categories" element={<AdminArticleCategories />} />
          <Route path="articles" element={<AdminArticles />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
