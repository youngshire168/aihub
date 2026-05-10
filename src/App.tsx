import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ToolsPage from './pages/ToolsPage';
import ToolDetailPage from './pages/ToolDetailPage';
import ArticlesPage from './pages/ArticlesPage';
import ArticleDetailPage from './pages/ArticleDetailPage';
import SubmitPage from './pages/SubmitPage';
import AdminLayout from './components/admin/AdminLayout';
import LoginPage from './pages/admin/LoginPage';
import ChangePasswordPage from './pages/admin/ChangePasswordPage';
import AdminDashboard from './pages/admin/Dashboard';
import AdminToolCategories from './pages/admin/ToolCategories';
import AdminTools from './pages/admin/Tools';
import AdminAds from './pages/admin/Ads';
import AdminArticleCategories from './pages/admin/ArticleCategories';
import AdminArticles from './pages/admin/Articles';
import ToolDiscovery from './pages/admin/ToolDiscovery';
import SEOSettings from './pages/admin/SEOSettings';
import ArticleGenerator from './pages/admin/ArticleGenerator';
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
        <Route path="/submit" element={<SubmitPage />} />
        <Route path="/admin/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="discover" element={<ToolDiscovery />} />
          <Route path="categories" element={<AdminToolCategories />} />
          <Route path="tools" element={<AdminTools />} />
          <Route path="ads" element={<AdminAds />} />
          <Route path="article-categories" element={<AdminArticleCategories />} />
          <Route path="articles" element={<AdminArticles />} />
          <Route path="article-generator" element={<ArticleGenerator />} />
          <Route path="seo" element={<SEOSettings />} />
          <Route path="change-password" element={<ChangePasswordPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;