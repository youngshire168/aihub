# AI工具导航网站 - 本地部署指南

## 项目结构

```
e:\aihub/
├── api/                    # 后端API服务
│   ├── server.ts          # Express API服务器
│   └── database.ts        # SQLite数据库
├── src/                    # 前端React应用
│   ├── components/         # React组件
│   ├── pages/             # 页面组件
│   ├── api/               # 前端API调用
│   ├── store/             # 状态管理(Zustand)
│   ├── hooks/             # 自定义Hooks
│   └── lib/               # 工具函数
├── database.sqlite        # SQLite数据库文件
└── package.json           # 项目依赖配置
```

## 技术栈

- **前端**: React 18 + TypeScript + Vite
- **后端**: Express + better-sqlite3
- **样式**: Tailwind CSS
- **状态管理**: Zustand
- **路由**: React Router v7
- **UI图标**: Lucide React

## 启动步骤

### 1. 安装依赖（已完成）
依赖已安装到 `node_modules` 目录。

### 2. 启动后端API服务器
```powershell
cd e:\aihub
npx tsx api/server.ts
```
后端服务将运行在 http://localhost:3001

### 3. 启动前端开发服务器
```powershell
# 在新的终端窗口中运行
cd e:\aihub
npm run dev
```
前端服务将运行在 http://localhost:5173

### 4. 一键启动（可选）
同时启动前后端服务：
```powershell
npm run dev:all
```

## 数据库说明

- 数据库文件: `database.sqlite`
- 首次启动时会自动创建表结构和初始化示例数据
- 包含以下数据:
  - 8个AI工具分类
  - 27个AI工具
  - 3个文章分类
  - 6篇示例文章

## 常见问题

### Q: npm install 很慢怎么办？
A: 可以使用淘宝镜像加速:
```powershell
npm config set registry https://registry.npmmirror.com
npm install
```

### Q: better-sqlite3 编译失败？
A: 确保已安装 Python 和 C++ 编译工具:
```powershell
npm install --global windows-build-tools
npm install
```

### Q: 端口被占用？
A: 修改 `package.json` 中的端口配置:
- API端口: 修改 `api/server.ts` 中的 `PORT`
- 前端端口: 修改 `vite.config.ts` 中的 `server.port`

## 项目功能

### 用户端
- AI工具分类浏览
- 工具搜索
- 文章阅读
- 主题切换（亮/暗模式）

### 管理后台 (/admin)
- 工具管理 (CRUD)
- 分类管理 (CRUD)
- 文章管理 (CRUD)
- 广告位管理

### 默认管理员
- 用户名: admin
- 密码: admin123
