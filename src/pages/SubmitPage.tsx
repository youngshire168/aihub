import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Send, ArrowLeft, CheckCircle, RefreshCw } from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { api } from '../api';

const SubmitPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    description: '',
    category_id: 0,
    icon: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [categories, setCategories] = useState<any[]>([]);
  const [captchaAnswer, setCaptchaAnswer] = useState('');
  const [captchaId, setCaptchaId] = useState('');
  const [captchaQuestion, setCaptchaQuestion] = useState('');
  const [captchaLoading, setCaptchaLoading] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const cats = await api.getToolCategories();
        setCategories(cats);
      } catch (err) {
        console.error('Failed to fetch categories:', err);
      }
    };
    fetchCategories();
  }, []);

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

    if (!formData.name || !formData.url || !formData.description || !formData.category_id) {
      setError('请填写所有必填项');
      return;
    }

    if (!captchaAnswer) {
      setError('请输入验证码');
      return;
    }

    if (!formData.url.startsWith('http://') && !formData.url.startsWith('https://')) {
      setError('请输入有效的URL地址');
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

      const response = await fetch('/api/submit-tool', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          slug: formData.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, ''),
        }),
      });

      if (response.ok) {
        setSubmitted(true);
      } else {
        const data = await response.json();
        setError(data.error || '提交失败，请稍后重试');
        fetchCaptcha();
      }
    } catch (err) {
      setError('提交失败，请检查网络连接');
      fetchCaptcha();
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <>
        <SEO title="提交成功 - AIBOX TOOLS" description="感谢您的提交" />
        <div className="min-h-screen cyber-grid-bg">
          <Header />
          <main className="container mx-auto px-4 py-16">
            <div className="max-w-md mx-auto text-center">
              <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
              <h1 className="font-cyber text-2xl font-bold text-white mb-4">提交成功！</h1>
              <p className="text-gray-400 mb-8">
                感谢您提交网站，我们会尽快审核。审核通过后，您的网站将显示在相应分类中。
              </p>
              <Link
                to="/"
                className="inline-flex items-center space-x-2 cyber-btn px-6 py-3"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>返回首页</span>
              </Link>
            </div>
          </main>
          <Footer />
        </div>
      </>
    );
  }

  return (
    <>
      <SEO title="提交网站 - AIBOX TOOLS" description="提交AI工具网站" />
      <div className="min-h-screen cyber-grid-bg">
        <Header />
        <main className="container mx-auto px-4 py-8">
          <div className="max-w-2xl mx-auto">
            <div className="mb-8">
              <Link
                to="/"
                className="inline-flex items-center space-x-2 text-cyan-400 hover:text-cyan-300 mb-4"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>返回首页</span>
              </Link>
              <h1 className="font-cyber text-3xl font-bold text-white mb-2">
                <span className="text-cyan-400">//</span> 提交网站
              </h1>
              <p className="text-gray-400">
                如果您有优秀的AI工具网站想要推荐，欢迎提交给我们！
              </p>
            </div>

            {error && (
              <div className="bg-red-400/10 border border-red-400/30 rounded-lg p-4 mb-6">
                <p className="text-red-400 text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="cyber-card rounded-lg p-6 space-y-6">
              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  网站名称 <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="例如：ChatGPT"
                  className="cyber-input w-full px-4 py-2 rounded"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  网站URL <span className="text-red-400">*</span>
                </label>
                <input
                  type="url"
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  placeholder="https://example.com"
                  className="cyber-input w-full px-4 py-2 rounded"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  网站描述 <span className="text-red-400">*</span>
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="简要描述这个网站的功能和特点..."
                  rows={4}
                  className="cyber-input w-full px-4 py-2 rounded resize-none"
                  required
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  选择分类 <span className="text-red-400">*</span>
                </label>
                <select
                  value={formData.category_id}
                  onChange={(e) => setFormData({ ...formData, category_id: parseInt(e.target.value) })}
                  className="cyber-input w-full px-4 py-2 rounded"
                  required
                >
                  <option value={0}>请选择分类</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  网站图标（可选）
                </label>
                <input
                  type="text"
                  value={formData.icon}
                  onChange={(e) => setFormData({ ...formData, icon: e.target.value })}
                  placeholder="图标名称或URL"
                  className="cyber-input w-full px-4 py-2 rounded"
                />
              </div>

              <div>
                <label className="block text-sm text-gray-400 mb-2">
                  验证码 <span className="text-red-400">*</span>
                </label>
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

              <div className="pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="cyber-btn w-full flex items-center justify-center space-x-2"
                >
                  {loading ? (
                    <>
                      <span className="animate-spin">⏳</span>
                      <span>提交中...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>提交网站</span>
                    </>
                  )}
                </button>
              </div>

              <div className="text-center text-gray-500 text-sm">
                <p>提交即表示您同意我们的</p>
                <p className="text-cyan-400">网站收录规范</p>
              </div>
            </form>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default SubmitPage;
