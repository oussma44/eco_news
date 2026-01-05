import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';
import { Market } from './pages/Market';
import { Community } from './pages/Community';
import { Auth } from './pages/Auth';
import { ArticleDetail } from './pages/ArticleDetail';

const Footer: React.FC = () => (
  <footer className="bg-slate-900 text-slate-400 py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <h3 className="text-white text-lg font-bold font-serif mb-4">EconNova</h3>
        <p className="text-sm">Empowering investors with real-time data and community-driven insights.</p>
      </div>
      <div>
        <h4 className="text-white font-medium mb-4">Market</h4>
        <ul className="space-y-2 text-sm">
          <li><a href="#" className="hover:text-white transition-colors">Stocks</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Crypto</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Forex</a></li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-medium mb-4">Company</h4>
        <ul className="space-y-2 text-sm">
          <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-medium mb-4">Subscribe</h4>
        <p className="text-sm mb-4">Get the Daily Market Brief.</p>
        <div className="flex">
            <input type="email" placeholder="Email" className="bg-slate-800 border-none rounded-l-md px-3 py-2 text-sm w-full focus:ring-1 focus:ring-brand-primary text-white" />
            <button className="bg-brand-primary text-white px-3 rounded-r-md text-sm font-bold">Go</button>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-4 mt-8 pt-8 border-t border-slate-800 text-xs text-center">
      © 2024 EconNova Financial. All rights reserved. Not financial advice.
    </div>
  </footer>
);

// Wrapper to hide Navbar/Footer on Auth page for cleaner look (optional)
const AppContent: React.FC = () => {
    return (
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/news/:id" element={<ArticleDetail />} />
              <Route path="/market" element={<Market />} />
              <Route path="/community" element={<Community />} />
              <Route path="/auth" element={<Auth />} />
            </Routes>
          </main>
          <Footer />
        </div>
    );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;