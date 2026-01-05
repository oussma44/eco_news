import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { mockDb } from '../services/mockData';
import { Article } from '../types';
import { Clock, TrendingUp, Lock, ArrowRight } from 'lucide-react';

export const Home: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNews = async () => {
      const data = await mockDb.getArticles();
      setArticles(data);
      setLoading(false);
    };
    fetchNews();
  }, []);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-primary"></div></div>;

  const featured = articles[0];
  const gridItems = articles.slice(1);

  return (
    <div className="pt-20 pb-12 bg-slate-50 dark:bg-slate-950 min-h-screen animate-fade-in transition-colors duration-300">
      {/* Ticker */}
      <div className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 py-3 overflow-hidden mb-8 relative shadow-sm z-10">
        <div className="whitespace-nowrap animate-marquee flex items-center">
          <span className="mx-6 font-mono font-bold text-green-600 dark:text-green-400 flex items-center gap-1">SPX <span className="text-xs bg-green-100 dark:bg-green-900/30 px-1 rounded">+0.49%</span></span>
          <span className="mx-6 font-mono font-bold text-red-600 dark:text-red-400 flex items-center gap-1">NDAQ <span className="text-xs bg-red-100 dark:bg-red-900/30 px-1 rounded">-0.30%</span></span>
          <span className="mx-6 font-mono font-bold text-green-600 dark:text-green-400 flex items-center gap-1">BTC <span className="text-xs bg-green-100 dark:bg-green-900/30 px-1 rounded">+1.95%</span></span>
          <span className="mx-6 font-mono font-bold text-green-600 dark:text-green-400 flex items-center gap-1">ETH <span className="text-xs bg-green-100 dark:bg-green-900/30 px-1 rounded">+2.53%</span></span>
          <span className="mx-6 font-bold text-slate-800 dark:text-slate-200 tracking-wider">| BREAKING: FED PAUSES HIKES |</span>
          <span className="mx-6 font-mono font-bold text-green-600 dark:text-green-400 flex items-center gap-1">AAPL <span className="text-xs bg-green-100 dark:bg-green-900/30 px-1 rounded">+0.12%</span></span>
           {/* Duplicate for seamless loop */}
          <span className="mx-6 font-bold text-slate-300 dark:text-slate-700">|</span>
          <span className="mx-6 font-mono font-bold text-green-600 dark:text-green-400">SPX +0.49%</span>
          <span className="mx-6 font-mono font-bold text-red-600 dark:text-red-400">NDAQ -0.30%</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h1 className="text-4xl font-serif font-bold text-slate-900 dark:text-white mb-2 tracking-tight">Global Economy</h1>
            <p className="text-slate-500 dark:text-slate-400">Real-time insights for the modern investor.</p>
          </div>
          <button className="hidden md:flex items-center gap-2 text-brand-primary font-bold hover:gap-3 transition-all">
             View All News <ArrowRight size={18} />
          </button>
        </div>

        {/* Featured Article */}
        {featured && (
          <Link to={`/news/${featured.id}`} className="block group mb-12">
            <div className="grid md:grid-cols-2 gap-0 bg-white dark:bg-slate-900 rounded-2xl shadow-sm dark:shadow-slate-900/50 overflow-hidden hover:shadow-2xl dark:hover:shadow-brand-primary/10 transition-all duration-500 border border-slate-100 dark:border-slate-800">
              <div className="h-64 md:h-auto overflow-hidden relative">
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
                <img src={featured.imageUrl} alt={featured.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-8 lg:p-12 flex flex-col justify-center">
                <span className="text-brand-primary font-bold tracking-wider text-xs uppercase mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse"></span>
                    {featured.category}
                </span>
                <h2 className="text-3xl lg:text-4xl font-serif font-bold text-slate-900 dark:text-white mb-4 group-hover:text-brand-primary transition-colors leading-tight">{featured.title}</h2>
                <p className="text-slate-600 dark:text-slate-300 mb-6 leading-relaxed text-lg">{featured.summary}</p>
                <div className="flex items-center text-slate-400 dark:text-slate-500 text-sm mt-auto border-t border-slate-100 dark:border-slate-800 pt-6">
                  <span className="font-bold text-slate-900 dark:text-slate-200 mr-3">{featured.author}</span>
                  <Clock size={14} className="mr-1" /> {featured.timestamp}
                </div>
              </div>
            </div>
          </Link>
        )}

        {/* News Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {gridItems.map((article) => (
            <Link key={article.id} to={`/news/${article.id}`} className="block">
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm dark:shadow-slate-900/50 overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group h-full flex flex-col border border-slate-100 dark:border-slate-800 hover:border-brand-primary/30 dark:hover:border-brand-primary/30">
                <div className="relative h-48 overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-60 z-10"></div>
                   <img src={article.imageUrl} alt={article.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                   {article.isPremium && (
                     <div className="absolute top-2 right-2 z-20 bg-yellow-400 text-yellow-900 text-[10px] font-black tracking-wider px-2 py-1 rounded shadow-sm flex items-center gap-1">
                       <Lock size={10} /> PREMIUM
                     </div>
                   )}
                   <span className="absolute bottom-2 left-3 z-20 text-white text-xs font-bold uppercase tracking-wider">{article.category}</span>
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex justify-end items-center mb-2">
                    <span className="text-slate-400 dark:text-slate-500 text-xs flex items-center font-medium"><Clock size={12} className="mr-1"/> {article.timestamp}</span>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-brand-primary transition-colors leading-snug">{article.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-3 mb-4 flex-grow leading-relaxed">{article.summary}</p>
                  <div className="text-brand-primary font-bold text-sm flex items-center gap-1 mt-auto group-hover:gap-2 transition-all">
                    Read Story <TrendingUp size={14} />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};