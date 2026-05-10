import { Link } from 'react-router-dom';
import { Zap, Github, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-opacity-95 border-t border-cyan-400/20 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <Zap className="w-8 h-8 text-cyan-400" />
              <div>
                <span className="font-cyber text-lg font-bold">
                  <span className="text-cyan-400">AIBOX</span>
                  <span className="text-pink-500"> TOOLS</span>
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              AI工具箱
            </p>
          </div>

          <div>
            <h3 className="font-cyber text-sm font-bold text-cyan-400 mb-4">快速链接</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-cyan-400 transition-colors">首页</Link></li>
              <li><Link to="/tools" className="text-gray-400 hover:text-cyan-400 transition-colors">AI工具</Link></li>
              <li><Link to="/articles" className="text-gray-400 hover:text-cyan-400 transition-colors">资讯文章</Link></li>
              <li><Link to="/submit" className="text-gray-400 hover:text-cyan-400 transition-colors">提交网站</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-cyber text-sm font-bold text-cyan-400 mb-4">文章分类</h3>
            <ul className="space-y-2">
              <li><Link to="/articles/news" className="text-gray-400 hover:text-cyan-400 transition-colors">AI新闻</Link></li>
              <li><Link to="/articles/tech" className="text-gray-400 hover:text-cyan-400 transition-colors">技术交流</Link></li>
              <li><Link to="/articles/qa" className="text-gray-400 hover:text-cyan-400 transition-colors">疑难解答</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-cyber text-sm font-bold text-cyan-400 mb-4">联系我们</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="cyber-divider" />

        <div className="text-center text-gray-500 text-sm">
          <p>本站与第三方网站无关，请注意甄别第三方网站信息，防止被骗！</p>
          <p className="mt-2">Copyright © 2026 AIbox Tools</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
