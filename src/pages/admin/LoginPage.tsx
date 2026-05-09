import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Lock, User, AlertCircle } from 'lucide-react';
import { useStore } from '../store';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!username || !password) {
      setError('请输入用户名和密码');
      return;
    }

    setLoading(true);
    
    if (username === 'admin' && password === 'admin123') {
      setUser({ username: 'admin' });
      navigate('/admin');
    } else {
      setError('用户名或密码错误');
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen cyber-grid-bg flex items-center justify-center">
      <div className="cyber-card rounded-lg p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <div className="relative inline-block mb-4">
            <Zap className="w-16 h-16 text-cyan-400" />
            <div className="absolute inset-0 bg-cyan-400/30 blur-lg" />
          </div>
          <h1 className="font-cyber text-2xl font-bold">
            <span className="text-cyan-400">NEURAL</span>
            <span className="text-pink-500">HUB</span>
          </h1>
          <p className="text-gray-400 text-sm mt-2">管理后台登录</p>
        </div>

        {error && (
          <div className="flex items-center space-x-2 text-red-400 mb-4 bg-red-400/10 p-3 rounded-lg">
            <AlertCircle className="w-4 h-4" />
            <span className="text-sm">{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">用户名</label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="请输入用户名"
                className="cyber-input w-full pl-10 rounded"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">密码</label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="请输入密码"
                className="cyber-input w-full pl-10 rounded"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="cyber-btn w-full"
          >
            {loading ? '登录中...' : '登录'}
          </button>
        </form>

        <div className="mt-6 text-center text-gray-500 text-xs">
          <p>默认用户名: admin</p>
          <p>默认密码: admin123</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
