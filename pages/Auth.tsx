import React, { useState } from 'react';
import { 
  Check, 
  Mail, 
  Lock, 
  User, 
  ArrowRight, 
  TrendingUp, 
  ShieldCheck, 
  Globe,
  Loader2,
  CheckCircle2
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export const Auth: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    newsletter: true,
    alerts: true
  });
  
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API Call and Email Service Trigger
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      
      // Auto-redirect after showing success message
      setTimeout(() => {
          // In a real app, this would redirect to dashboard
          // navigate('/'); 
      }, 4000);
    }, 2000);
  };

  // Success View (Simulating Email Trigger)
  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4 animate-fade-in">
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-xl max-w-md w-full text-center border border-slate-100 dark:border-slate-800">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8 text-green-600 dark:text-green-400" />
            </div>
            <h2 className="text-3xl font-serif font-bold text-slate-900 dark:text-white mb-2">Welcome to EconNova!</h2>
            <p className="text-slate-600 dark:text-slate-400 mb-6">
                Your account has been successfully created.
            </p>
            
            <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700 text-left mb-6">
                <h4 className="font-bold text-slate-800 dark:text-slate-200 text-sm mb-2 flex items-center gap-2">
                    <Mail size={16} className="text-brand-primary"/> Email Confirmation Sent
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    We've sent a welcome email to <strong>{formData.email}</strong>. 
                </p>
                {(formData.newsletter || formData.alerts) && (
                     <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
                        <p className="text-xs text-green-700 dark:text-green-400 font-medium flex items-center gap-1">
                            <Check size={12} /> Daily Market Brief activated
                        </p>
                        <p className="text-xs text-green-700 dark:text-green-400 font-medium flex items-center gap-1">
                            <Check size={12} /> Breaking News Alerts activated
                        </p>
                     </div>
                )}
            </div>

            <button 
                onClick={() => { setSuccess(false); navigate('/'); }}
                className="w-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold py-3 rounded-lg hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors"
            >
                Go to Dashboard
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-white dark:bg-slate-950 transition-colors duration-300">
      
      {/* Left Side - Form */}
      <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 lg:px-20 xl:px-24 py-12 lg:py-0">
        <div className="w-full max-w-sm mx-auto lg:w-96">
            <div className="mb-10">
                <Link to="/" className="flex items-center gap-2 mb-8 group">
                    <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center text-white font-bold group-hover:bg-blue-600 transition-colors">E</div>
                    <span className="font-serif text-xl font-bold text-slate-800 dark:text-white">EconNova</span>
                </Link>
                <h2 className="text-3xl font-serif font-bold text-slate-900 dark:text-white tracking-tight">
                    {isLogin ? 'Welcome back' : 'Start your journey'}
                </h2>
                <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                    {isLogin ? "Access your personalized market feed." : "Join 12,000+ investors getting the daily edge."}
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                {!isLogin && (
                    <div className="animate-slide-up">
                        <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <User size={18} className="text-slate-400" />
                            </div>
                            <input 
                                id="name" 
                                type="text" 
                                required
                                value={formData.name}
                                onChange={handleInputChange}
                                className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white bg-white dark:bg-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all" 
                                placeholder="Warren Buffett" 
                            />
                        </div>
                    </div>
                )}

                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email address</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Mail size={18} className="text-slate-400" />
                        </div>
                        <input 
                            id="email" 
                            type="email" 
                            required
                            value={formData.email}
                            onChange={handleInputChange}
                            className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white bg-white dark:bg-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all" 
                            placeholder="investor@example.com" 
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="password" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Password</label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Lock size={18} className="text-slate-400" />
                        </div>
                        <input 
                            id="password" 
                            type="password" 
                            required
                            value={formData.password}
                            onChange={handleInputChange}
                            className="block w-full pl-10 pr-3 py-2.5 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white bg-white dark:bg-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent transition-all" 
                            placeholder="••••••••" 
                        />
                    </div>
                </div>

                {!isLogin && (
                    <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-lg border border-slate-100 dark:border-slate-800 animate-slide-up">
                        <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">Email Preferences</h4>
                        <div className="space-y-3">
                            <label className="flex items-start cursor-pointer">
                                <input 
                                    id="newsletter" 
                                    type="checkbox" 
                                    checked={formData.newsletter}
                                    onChange={handleInputChange}
                                    className="mt-1 h-4 w-4 text-brand-primary border-slate-300 dark:border-slate-600 rounded focus:ring-brand-primary bg-white dark:bg-slate-800" 
                                />
                                <span className="ml-3 text-sm text-slate-600 dark:text-slate-400">
                                    <span className="block font-medium text-slate-800 dark:text-slate-200">Daily Market Brief</span>
                                    Receive a morning summary of overnight markets directly to your inbox.
                                </span>
                            </label>
                            <label className="flex items-start cursor-pointer">
                                <input 
                                    id="alerts" 
                                    type="checkbox" 
                                    checked={formData.alerts}
                                    onChange={handleInputChange}
                                    className="mt-1 h-4 w-4 text-brand-primary border-slate-300 dark:border-slate-600 rounded focus:ring-brand-primary bg-white dark:bg-slate-800" 
                                />
                                <span className="ml-3 text-sm text-slate-600 dark:text-slate-400">
                                    <span className="block font-medium text-slate-800 dark:text-slate-200">Breaking News Alerts</span>
                                    Instant emails for high-impact economic events.
                                </span>
                            </label>
                        </div>
                    </div>
                )}

                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-md text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-all disabled:opacity-70 disabled:cursor-wait"
                >
                    {loading ? (
                        <span className="flex items-center gap-2"><Loader2 className="animate-spin" size={18}/> Processing...</span>
                    ) : (
                        <span className="flex items-center gap-2">
                            {isLogin ? 'Sign In' : 'Create Account'} <ArrowRight size={18} />
                        </span>
                    )}
                </button>
            </form>

            <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 text-center">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}
                    <button 
                        onClick={() => {
                            setIsLogin(!isLogin);
                            setSuccess(false);
                            setFormData(prev => ({ ...prev, name: '', email: '', password: '' }));
                        }}
                        className="ml-2 font-bold text-brand-primary hover:text-blue-700 transition-colors"
                    >
                        {isLogin ? 'Sign up free' : 'Log in'}
                    </button>
                </p>
            </div>
        </div>
      </div>

      {/* Right Side - Hero Image & Social Proof */}
      <div className="hidden lg:block relative w-0 flex-1 overflow-hidden bg-slate-900">
        <img 
            className="absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-overlay"
            src="https://images.unsplash.com/photo-1611974765270-ca1258634369?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
            alt="Financial Data"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900/90 to-blue-900/50" />
        
        <div className="absolute inset-0 flex flex-col justify-between p-20 z-10">
            <div className="flex justify-end">
                 <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 text-white text-xs font-medium flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                    </span>
                    Live Market Data
                 </div>
            </div>

            <div>
                <blockquote className="mb-8">
                    <p className="text-2xl font-serif text-white leading-relaxed mb-4">
                        "EconNova changed how I start my morning. The AI insights and community alpha are unmatched in the industry."
                    </p>
                    <footer className="flex items-center gap-4">
                        <img 
                            className="h-12 w-12 rounded-full border-2 border-white/20" 
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" 
                            alt="User" 
                        />
                        <div>
                            <div className="text-white font-bold">David Chen</div>
                            <div className="text-slate-400 text-sm">Portfolio Manager, NYC</div>
                        </div>
                    </footer>
                </blockquote>

                <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/10">
                    <div>
                        <div className="text-brand-primary mb-2"><Globe size={24} /></div>
                        <h4 className="text-white font-bold">Global News</h4>
                        <p className="text-slate-400 text-xs mt-1">24/7 coverage of world markets.</p>
                    </div>
                    <div>
                        <div className="text-brand-primary mb-2"><TrendingUp size={24} /></div>
                        <h4 className="text-white font-bold">AI Analytics</h4>
                        <p className="text-slate-400 text-xs mt-1">Gemini-powered forecasting.</p>
                    </div>
                    <div>
                        <div className="text-brand-primary mb-2"><ShieldCheck size={24} /></div>
                        <h4 className="text-white font-bold">Verified Data</h4>
                        <p className="text-slate-400 text-xs mt-1">Trusted by 150+ institutions.</p>
                    </div>
                </div>
            </div>
        </div>
      </div>

    </div>
  );
};