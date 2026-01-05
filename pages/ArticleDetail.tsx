import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { mockDb } from '../services/mockData';
import { Article } from '../types';
import { Clock, ArrowLeft, User, Tag, Share2, Bookmark } from 'lucide-react';

export const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticle = async () => {
      if (id) {
        const data = await mockDb.getArticleById(id);
        setArticle(data);
      }
      setLoading(false);
    };
    fetchArticle();
  }, [id]);

  if (loading) return <div className="min-h-screen pt-20 flex justify-center bg-slate-50 dark:bg-slate-950"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary"></div></div>;
  if (!article) return <div className="min-h-screen pt-20 flex flex-col items-center justify-center text-slate-500 bg-slate-50 dark:bg-slate-950">
      <h2 className="text-2xl font-bold mb-4">Article not found</h2>
      <Link to="/" className="text-brand-primary hover:underline">Return Home</Link>
  </div>;

  return (
    <div className="pt-24 pb-12 bg-white dark:bg-slate-950 min-h-screen animate-fade-in transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation */}
        <Link to="/" className="inline-flex items-center text-slate-500 hover:text-brand-primary transition-colors mb-8 group">
          <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Back to News
        </Link>

        {/* Header */}
        <div className="mb-8">
            <span className="inline-block px-3 py-1 rounded-full bg-brand-primary/10 dark:bg-brand-primary/20 text-brand-primary text-xs font-bold uppercase tracking-wide mb-4">
                {article.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-slate-900 dark:text-white leading-tight mb-6">
                {article.title}
            </h1>
            
            <div className="flex flex-wrap items-center justify-between border-y border-slate-100 dark:border-slate-800 py-4">
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-500 dark:text-slate-300">
                             <User size={20} />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-slate-900 dark:text-white">{article.author}</p>
                            <p className="text-xs text-slate-500 dark:text-slate-400">Financial Analyst</p>
                        </div>
                    </div>
                    <div className="flex items-center text-slate-400 dark:text-slate-500 text-sm">
                        <Clock size={16} className="mr-2" />
                        {article.timestamp}
                    </div>
                </div>
                <div className="flex gap-2 mt-4 sm:mt-0">
                    <button className="p-2 text-slate-400 hover:text-brand-primary hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-all">
                        <Share2 size={20} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-brand-primary hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-all">
                        <Bookmark size={20} />
                    </button>
                </div>
            </div>
        </div>

        {/* Hero Image */}
        <div className="relative aspect-video w-full mb-10 rounded-2xl overflow-hidden shadow-lg border border-slate-100 dark:border-slate-800">
            <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover" />
        </div>

        {/* Content */}
        <div className="prose prose-lg prose-slate dark:prose-invert max-w-none">
            <p className="lead text-xl text-slate-600 dark:text-slate-300 font-medium mb-8 leading-relaxed">
                {article.summary}
            </p>
            <div className="text-slate-800 dark:text-slate-200 leading-8 space-y-6">
                {article.content.split('\n\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))}
            </div>
        </div>

        {/* Tags/Footer */}
        <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2"><Tag size={16}/> Related Topics</h4>
            <div className="flex gap-2">
                <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-3 py-1 rounded-full text-sm hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer transition-colors">Economy</span>
                <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-3 py-1 rounded-full text-sm hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer transition-colors">{article.category}</span>
                <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-3 py-1 rounded-full text-sm hover:bg-slate-200 dark:hover:bg-slate-700 cursor-pointer transition-colors">Finance</span>
            </div>
        </div>

      </div>
    </div>
  );
};