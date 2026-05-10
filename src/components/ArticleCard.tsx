import { Link } from 'react-router-dom';
import { Eye, Calendar } from 'lucide-react';

interface ArticleCardProps {
  article: {
    id: number;
    title: string;
    slug: string;
    summary: string;
    cover_image: string;
    author: string;
    view_count: number;
    featured: number;
    category_name?: string;
    created_at: string;
  };
}

const ArticleCard = ({ article }: ArticleCardProps) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <article className="cyber-card rounded-lg overflow-hidden group">
      {article.cover_image && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={article.cover_image}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
          {article.featured === 1 && (
            <span className="absolute top-3 right-3 cyber-badge">
              精选
            </span>
          )}
        </div>
      )}
      
      <div className="p-5">
        {article.category_name && (
          <span className="text-xs text-cyan-400 font-medium">
            {article.category_name}
          </span>
        )}
        
        <h3 className="font-cyber text-lg font-bold text-white mt-2 mb-2 line-clamp-2 group-hover:text-cyan-400 transition-colors">
          <Link to={`/article/${article.id}`}>
            {article.title}
          </Link>
        </h3>
        
        <p className="text-gray-400 text-sm line-clamp-2 mb-4">
          {article.summary}
        </p>
        
        <div className="flex items-center justify-between text-xs text-gray-500">
          <div className="flex items-center space-x-3">
            <span className="flex items-center space-x-1">
              <Calendar className="w-3 h-3" />
              <span>{formatDate(article.created_at)}</span>
            </span>
            <span className="flex items-center space-x-1">
              <Eye className="w-3 h-3" />
              <span>{article.view_count}</span>
            </span>
          </div>
          <span className="text-cyan-400">{article.author}</span>
        </div>
      </div>
    </article>
  );
};

export default ArticleCard;
