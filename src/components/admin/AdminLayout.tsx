import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FolderOpen, Wrench, Megaphone, FileText, Layers, LogOut } from 'lucide-react';
import { useEffect } from 'react';
import { useStore } from '../../store';

const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isLoggedIn, logout } = useStore();

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate('/admin/login');
    }
  }, [isLoggedIn, navigate]);

  const menuItems = [
    { path: '/admin', label: '仪表盘', icon: LayoutDashboard, exact: true },
    { path: '/admin/categories', label: '工具分类', icon: FolderOpen },
    { path: '/admin/tools', label: 'AI工具管理', icon: Wrench },
    { path: '/admin/ads', label: '广告管理', icon: Megaphone },
    { path: '/admin/article-categories', label: '文章分类', icon: Layers },
    { path: '/admin/articles', label: '文章管理', icon: FileText },
  ];

  const isActive = (path: string, exact?: boolean) => {
    if (exact) return location.pathname === path;
    return location.pathname.startsWith(path);
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  if (!isLoggedIn()) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="flex">
        <aside className="w-64 bg-gray-900 border-r border-cyan-400/20 min-h-screen">
          <div className="p-6">
            <h1 className="font-cyber text-xl font-bold text-cyan-400">管理后台</h1>
          </div>
          
          <nav className="px-4">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = item.exact ? isActive(item.path, true) : isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg mb-2 transition-colors ${
                    active
                      ? 'bg-cyan-400/20 text-cyan-400'
                      : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="absolute bottom-0 w-64 p-4 border-t border-cyan-400/20 space-y-2">
            <button
              onClick={handleLogout}
              className="flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-red-400 transition-colors w-full"
            >
              <LogOut className="w-5 h-5" />
              <span>退出登录</span>
            </button>
            <Link
              to="/"
              className="flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-cyan-400 transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span>返回前台</span>
            </Link>
          </div>
        </aside>

        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
