import { Link } from 'react-router-dom';
import { ExternalLink, Star } from 'lucide-react';

interface ToolCardProps {
  tool: {
    id: number;
    name: string;
    slug: string;
    description: string;
    url: string;
    icon: string;
    featured: number;
    category_name?: string;
  };
}

const ToolCard = ({ tool }: ToolCardProps) => {
  return (
    <article className="cyber-card rounded-lg p-6">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          {tool.icon ? (
            <img
              src={tool.icon}
              alt={tool.name}
              className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-400/20 to-purple-500/20 p-2"
              loading="lazy"
            />
          ) : (
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-400/20 to-purple-500/20 flex items-center justify-center">
              <span className="text-2xl font-bold text-cyan-400">
                {tool.name.charAt(0)}
              </span>
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-2">
            <h3 className="font-cyber text-lg font-bold text-white truncate">
              {tool.name}
            </h3>
            {tool.featured === 1 && (
              <Star className="w-4 h-4 text-yellow-400 flex-shrink-0" fill="currentColor" />
            )}
          </div>
          
          <p className="text-gray-400 text-sm line-clamp-2 mb-3">
            {tool.description}
          </p>
          
          {tool.category_name && (
            <span className="inline-block text-xs text-cyan-400/70 mb-3">
              {tool.category_name}
            </span>
          )}
          
          <div className="flex items-center space-x-3">
            <a
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1 text-cyan-400 hover:text-cyan-300 transition-colors text-sm font-medium"
            >
              <span>访问</span>
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              to={`/tool/${tool.id}`}
              className="text-gray-400 hover:text-cyan-400 transition-colors text-sm"
            >
              详情
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ToolCard;
