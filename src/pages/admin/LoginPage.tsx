import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Zap, Lock, User, AlertCircle, RefreshCw } from 'lucide-react';
import { useStore } from '../../store';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [captchaId, setCaptchaId] = useState('');
  const [captchaQuestion, setCaptchaQuestion] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [captchaLoading, setCaptchaLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser } = useStore();

  const fetchCaptcha = async () => {
    setCaptchaLoading(true);
    try {
      const response = await fetch('/api/captcha');
      const data = await response.json();
      setCaptchaId(data.id);
      setCaptchaQuestion(data.question);
      setCaptchaAnswer('');
    } catch (error) {
      console.error('获取验证码失败:', error);
    } finally {
      setCaptchaLoading(false);
    }
  };

  useEffect(() => {
    fetchCaptcha();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!username || !password) {
      setError('请输入用户名和密码');
      return;
    }

    if (!captchaAnswer) {
      setError('请输入验证码');
      return;
    }

    setLoading(true);
    
    try {
      const verifyResponse = await fetch('/api/captcha/verify', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: captchaId,
          answer: captchaAnswer
        }),
      });

      const verifyData = await verifyResponse.json();

      if (!verifyData.valid) {
        setError(verifyData.error || '验证码错误');
        fetchCaptcha();
        setLoading(false);
        return;
      }

      const loginResponse = await fetch('/api/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      const loginData = await loginResponse.json();

      if (loginData.success) {
        setUser({ username: 'admin' });
        navigate('/admin');
      } else {
        setError(loginData.error || '用户名或密码错误');
        fetchCaptcha();
      }
    } catch (error) {
      setError('登录失败，请稍后重试');
      fetchCaptcha();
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
            <span className="text-cyan-400">AIBOX</span>
            <span className="text-pink-500"> TOOLS</span>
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
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="w-5 h-5 text-gray-500" />
              </div>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="请输入用户名"
                className="cyber-input has-icon w-full rounded"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">密码</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Lock className="w-5 h-5 text-gray-500" />
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="请输入密码"
                className="cyber-input has-icon w-full rounded"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-2">验证码</label>
            <div className="flex space-x-3">
              <div className="flex-1">
                <input
                  type="text"
                  value={captchaAnswer}
                  onChange={(e) => setCaptchaAnswer(e.target.value)}
                  placeholder="请输入计算结果"
                  className="cyber-input w-full rounded"
                  maxLength={10}
                />
              </div>
              <button
                type="button"
                onClick={fetchCaptcha}
                disabled={captchaLoading}
                className="cyber-btn-outline px-4 flex items-center justify-center"
              >
                <RefreshCw className={`w-5 h-5 ${captchaLoading ? 'animate-spin' : ''}`} />
              </button>
            </div>
            <p className="mt-2 text-cyan-400 font-medium">
              {captchaQuestion || '加载中...'}
            </p>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="cyber-btn w-full"
          >
            {loading ? '登录中...' : '登录'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;