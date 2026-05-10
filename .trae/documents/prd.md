# AI工具导航网站 - 产品需求文档

## 1. 产品概述

一个赛博朋克风格的AI工具导航网站，集成了AI工具导航、内容管理系统和广告管理功能。目标用户是寻找AI工具和AI相关资讯的用户群体。

## 2. 核心功能

### 2.1 前台展示
- 首页展示AI工具分类和工具卡片
- 工具分类导航和筛选
- 广告位展示（支持广告联盟代码）
- 文章内容三栏布局展示
- SEO优化：语义化HTML、Meta标签、结构化数据

### 2.2 后台管理
- AI工具分类管理（增删改查）
- AI工具管理（名称、描述、链接、图标、分类）
- 广告位管理（广告联盟代码）
- 文章分类管理（AI新闻、技术交流、疑难解答）
- 文章内容管理（标题、封面、摘要、内容、分类）

## 3. 技术架构

- 前端：React 18 + TypeScript + TailwindCSS
- 后端：Express.js + TypeScript
- 数据库：SQLite（使用better-sqlite3）
- 路由：React Router v6

## 4. 页面结构

### 前台页面
- `/` - 首页（工具导航 + 文章内容）
- `/tools/:categoryId` - 分类工具列表
- `/tool/:id` - 工具详情
- `/articles/:categoryId` - 文章分类列表
- `/article/:id` - 文章详情

### 后台页面
- `/admin` - 后台首页
- `/admin/tools` - 工具管理
- `/admin/categories` - 分类管理
- `/admin/ads` - 广告管理
- `/admin/articles` - 文章管理
- `/admin/article-categories` - 文章分类管理
