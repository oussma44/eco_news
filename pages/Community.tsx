import React, { useEffect, useState, useRef } from 'react';
import { mockDb } from '../services/mockData';
import { Post } from '../types';
import { 
  MessageSquare, 
  Heart, 
  Share2, 
  Send, 
  User, 
  Hash, 
  TrendingUp, 
  MoreHorizontal,
  Flame,
  Award,
  Trash2,
  Reply,
  Flag
} from 'lucide-react';

export const Community: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPostContent, setNewPostContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Mock Trending Topics
  const trendingTopics = [
    { tag: 'FedRate', count: '12.4k' },
    { tag: 'AI_Revolution', count: '8.2k' },
    { tag: 'BitcoinHalving', count: '5.1k' },
    { tag: 'EarningsSeason', count: '3.9k' },
  ];

  useEffect(() => {
    const fetchPosts = async () => {
      const data = await mockDb.getPosts();
      setPosts(data);
      setLoading(false);
    };
    fetchPosts();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;
    
    // Optimistic update simulating a logged in user
    const post = await mockDb.addPost(newPostContent, 'You');
    setPosts([post, ...posts]);
    setNewPostContent('');
  };

  const toggleLike = (postId: string) => {
    setLikedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  const handleDelete = (postId: string) => {
    setPosts(prev => prev.filter(p => p.id !== postId));
    setActiveDropdown(null);
  };

  const handleReply = (author: string) => {
    setNewPostContent(`@${author} `);
    setActiveDropdown(null);
    textareaRef.current?.focus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getFilteredPosts = () => {
    if (activeFilter === 'All') return posts;
    return posts.filter(p => p.tags.some(t => t.toLowerCase().includes(activeFilter.toLowerCase())));
  };

  if (loading) return <div className="min-h-screen pt-20 flex justify-center bg-slate-50 dark:bg-slate-950"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-brand-primary"></div></div>;

  return (
    <div className="pt-24 pb-12 bg-slate-50 dark:bg-slate-950 min-h-screen animate-fade-in transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-4 border-b border-slate-200 dark:border-slate-800 pb-6">
            <div>
                <h1 className="text-3xl font-serif font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    Investor Community <div className="bg-brand-primary/10 dark:bg-brand-primary/20 text-brand-primary text-xs px-2 py-1 rounded-full font-sans font-bold">BETA</div>
                </h1>
                <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-2xl">
                    Connect with thousands of traders and analysts. Share real-time sentiment and alpha.
                </p>
            </div>
            <div className="flex gap-2">
                 {['All', 'Crypto', 'Tech', 'Stocks'].map((filter) => (
                    <button 
                        key={filter}
                        onClick={() => setActiveFilter(filter)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                            activeFilter === filter 
                            ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md' 
                            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                    >
                        {filter}
                    </button>
                 ))}
            </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Feed */}
            <div className="lg:col-span-2 space-y-6">
                
                {/* Create Post Card */}
                <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm p-6 border border-slate-100 dark:border-slate-800 ring-1 ring-slate-900/5 dark:ring-white/5 focus-within:ring-brand-primary/50 transition-all">
                  <form onSubmit={handleSubmit}>
                    <div className="flex gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-primary to-indigo-600 flex items-center justify-center text-white shadow-md shrink-0">
                        <User size={24} />
                      </div>
                      <div className="flex-grow">
                        <textarea
                          ref={textareaRef}
                          value={newPostContent}
                          onChange={(e) => setNewPostContent(e.target.value)}
                          placeholder="What's your market sentiment today? (e.g. $SPX looking bullish...)"
                          className="w-full border-0 bg-transparent p-2 text-lg focus:ring-0 resize-none text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"
                          rows={2}
                        />
                        <div className="flex justify-between items-center mt-3 pt-3 border-t border-slate-50 dark:border-slate-800">
                            <div className="flex gap-2 text-slate-400 dark:text-slate-500">
                                <button type="button" className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-colors"><Hash size={18}/></button>
                                <button type="button" className="p-2 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-full transition-colors"><TrendingUp size={18}/></button>
                            </div>
                            <button 
                                type="submit"
                                disabled={!newPostContent.trim()}
                                className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-2 rounded-full font-bold text-sm hover:bg-slate-800 dark:hover:bg-slate-200 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                            >
                                <Send size={14} /> Post
                            </button>
                        </div>
                      </div>
                    </div>
                  </form>
                </div>

                {/* Posts Feed */}
                <div className="space-y-4">
                  {getFilteredPosts().map((post) => {
                    const isLiked = likedPosts.has(post.id);
                    const likeCount = isLiked ? post.likes + 1 : post.likes;
                    const isMenuOpen = activeDropdown === post.id;

                    return (
                        <div key={post.id} className="bg-white dark:bg-slate-900 rounded-xl shadow-sm p-6 border border-slate-100 dark:border-slate-800 hover:border-brand-primary/20 dark:hover:border-brand-primary/20 transition-all animate-slide-up group relative">
                        <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white shadow-sm ${
                                    post.author === 'You' ? 'bg-indigo-600' : 'bg-slate-400 dark:bg-slate-600'
                                }`}>
                                    {post.author[0]}
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-1">
                                        {post.author}
                                        {post.likes > 50 && <Award size={14} className="text-yellow-500" fill="currentColor" />}
                                    </h3>
                                    <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">{post.timestamp}</span>
                                </div>
                            </div>
                            
                            {/* Dropdown Menu */}
                            <div className="relative">
                                <button 
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setActiveDropdown(isMenuOpen ? null : post.id);
                                    }}
                                    className={`text-slate-300 dark:text-slate-600 hover:text-slate-600 dark:hover:text-slate-300 p-1 rounded-full hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors ${isMenuOpen ? 'bg-slate-50 dark:bg-slate-800 text-slate-600' : ''}`}
                                >
                                    <MoreHorizontal size={20} />
                                </button>
                                
                                {isMenuOpen && (
                                    <>
                                        <div className="fixed inset-0 z-40 cursor-default" onClick={() => setActiveDropdown(null)}></div>
                                        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-xl border border-slate-100 dark:border-slate-700 z-50 overflow-hidden animate-fade-in">
                                            {post.author === 'You' ? (
                                                <button 
                                                    onClick={() => handleDelete(post.id)}
                                                    className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 flex items-center gap-2 transition-colors font-medium"
                                                >
                                                    <Trash2 size={16} /> Delete Post
                                                </button>
                                            ) : (
                                                <>
                                                    <button 
                                                        onClick={() => handleReply(post.author)}
                                                        className="w-full text-left px-4 py-3 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2 transition-colors border-b border-slate-50 dark:border-slate-700 font-medium"
                                                    >
                                                        <Reply size={16} /> Reply to user
                                                    </button>
                                                    <button 
                                                        onClick={() => setActiveDropdown(null)}
                                                        className="w-full text-left px-4 py-3 text-sm text-slate-400 dark:text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-700 flex items-center gap-2 transition-colors"
                                                    >
                                                        <Flag size={16} /> Report Content
                                                    </button>
                                                </>
                                            )}
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                        
                        <p className="text-slate-800 dark:text-slate-300 leading-relaxed mb-4 text-base">
                            {post.content}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-4">
                            {post.tags.map(tag => (
                                <span key={tag} className="text-brand-primary text-sm font-medium hover:underline cursor-pointer">#{tag}</span>
                            ))}
                        </div>

                        <div className="flex items-center gap-8 text-slate-500 dark:text-slate-500 border-t border-slate-50 dark:border-slate-800 pt-4">
                            <button 
                                onClick={() => toggleLike(post.id)}
                                className={`flex items-center gap-2 transition-colors text-sm font-medium group ${isLiked ? 'text-pink-600' : 'hover:text-pink-500'}`}
                            >
                                <Heart size={18} className={`transition-all ${isLiked ? 'fill-pink-600 scale-110' : 'group-hover:scale-110'}`} /> 
                                <span>{likeCount}</span>
                            </button>
                            <button 
                                onClick={() => handleReply(post.author)}
                                className="flex items-center gap-2 hover:text-brand-primary transition-colors text-sm font-medium"
                            >
                                <MessageSquare size={18} /> 
                                <span>Comment</span>
                            </button>
                            <button className="flex items-center gap-2 hover:text-brand-primary transition-colors text-sm font-medium ml-auto">
                                <Share2 size={18} /> 
                                <span>Share</span>
                            </button>
                        </div>
                        </div>
                    );
                  })}
                </div>
            </div>

            {/* Sidebar (Desktop Only) */}
            <div className="hidden lg:block space-y-6">
                {/* Trending Topics Widget */}
                <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 p-6 sticky top-24">
                    <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                        <Flame size={20} className="text-orange-500" /> Trending Now
                    </h3>
                    <div className="space-y-4">
                        {trendingTopics.map((topic, index) => (
                            <div key={index} className="flex justify-between items-center group cursor-pointer">
                                <div>
                                    <p className="font-medium text-slate-700 dark:text-slate-300 group-hover:text-brand-primary transition-colors">#{topic.tag}</p>
                                    <p className="text-xs text-slate-400 dark:text-slate-500">{topic.count} posts</p>
                                </div>
                                <MoreHorizontal size={16} className="text-slate-300 dark:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-6 py-2 text-sm text-brand-primary font-medium hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg transition-colors">
                        Show more
                    </button>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};