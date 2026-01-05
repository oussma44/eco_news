import React, { useEffect, useState } from 'react';
import { mockDb } from '../services/mockData';
import { getMarketAnalysis } from '../services/geminiService';
import { StockData, OHLCData } from '../types';
import { 
  ComposedChart, 
  Bar, 
  Area,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Sparkles, 
  Loader2, 
  BarChart2, 
  DollarSign, 
  Activity, 
  PieChart,
  Eye,
  EyeOff
} from 'lucide-react';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const data: OHLCData = payload[0].payload;
    return (
      <div className="bg-white dark:bg-slate-800 p-3 border border-slate-200 dark:border-slate-700 shadow-xl rounded-lg text-sm z-50">
        <p className="font-bold text-slate-900 dark:text-white mb-1">{label}</p>
        <div className="space-y-1 font-mono">
          <p className="flex justify-between gap-4">
            <span className="text-slate-500 dark:text-slate-400">Price:</span> 
            <span className="font-bold text-brand-primary">${data.close.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
          </p>
          <div className="border-t border-slate-100 dark:border-slate-700 my-1"></div>
          <p className="flex justify-between gap-4">
            <span className="text-slate-500 dark:text-slate-400">Vol:</span> 
            <span className="dark:text-slate-200">{(data.volume / 1000).toFixed(1)}k</span>
          </p>
        </div>
      </div>
    );
  }
  return null;
};

export const Market: React.FC = () => {
  const [stocks, setStocks] = useState<StockData[]>([]);
  const [selectedStock, setSelectedStock] = useState<StockData | null>(null);
  const [chartData, setChartData] = useState<OHLCData[]>([]);
  const [timeRange, setTimeRange] = useState('1D');
  const [aiAnalysis, setAiAnalysis] = useState<string>('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [chartLoading, setChartLoading] = useState(false);

  // Visibility States
  const [showPrice, setShowPrice] = useState(true);
  const [showVolume, setShowVolume] = useState(true);

  // Initial Load
  useEffect(() => {
    const loadData = async () => {
      const data = await mockDb.getStocks();
      setStocks(data);
      if (data.length > 0) {
        setSelectedStock(data[0]);
        setChartData(data[0].history);
      }
      setLoading(false);
    };
    loadData();
  }, []);

  // Handle Range or Stock Change
  useEffect(() => {
    const fetchHistory = async () => {
        if (!selectedStock) return;
        setChartLoading(true);
        const history = await mockDb.getStockHistory(selectedStock.symbol, timeRange);
        setChartData(history);
        setChartLoading(false);
    };
    fetchHistory();
  }, [timeRange, selectedStock]);

  const handleAnalyze = async () => {
    if (!selectedStock) return;
    setIsAnalyzing(true);
    setAiAnalysis('');
    const analysis = await getMarketAnalysis(selectedStock);
    setAiAnalysis(analysis);
    setIsAnalyzing(false);
  };

  useEffect(() => {
    setAiAnalysis('');
  }, [selectedStock]);

  if (loading) return <div className="min-h-screen pt-20 flex justify-center bg-slate-50 dark:bg-slate-950"><Loader2 className="animate-spin text-brand-primary" /></div>;

  return (
    <div className="pt-24 pb-12 bg-slate-50 dark:bg-slate-950 min-h-screen animate-fade-in transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-serif font-bold text-slate-900 dark:text-white mb-8">Market Terminal</h1>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Stock List (Sidebar) */}
          <div className="lg:col-span-1 space-y-3 h-[80vh] overflow-y-auto pr-2 custom-scrollbar">
            {stocks.map((stock) => (
              <div 
                key={stock.symbol}
                onClick={() => setSelectedStock(stock)}
                className={`p-4 rounded-xl border transition-all cursor-pointer hover:shadow-md ${
                  selectedStock?.symbol === stock.symbol 
                    ? 'bg-slate-900 dark:bg-brand-primary border-slate-900 dark:border-brand-primary text-white shadow-lg transform scale-[1.02]' 
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-brand-primary/50 text-slate-900 dark:text-slate-100'
                }`}
              >
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-bold text-lg">{stock.symbol}</h3>
                        <p className={`text-xs ${selectedStock?.symbol === stock.symbol ? 'text-slate-400 dark:text-slate-200' : 'text-slate-500 dark:text-slate-400'}`}>{stock.name}</p>
                    </div>
                    {stock.change >= 0 ? 
                        <div className="bg-green-500/20 p-1 rounded-full"><ArrowUpRight size={16} className="text-green-500 dark:text-green-400" /></div> : 
                        <div className="bg-red-500/20 p-1 rounded-full"><ArrowDownRight size={16} className="text-red-500 dark:text-red-400" /></div>
                    }
                </div>
                <div className="mt-4 flex justify-between items-end">
                    <span className="font-mono font-medium text-xl">{stock.price.toLocaleString()}</span>
                    <span className={`text-sm font-bold ${stock.change >= 0 ? 'text-green-500 dark:text-green-400' : 'text-red-500 dark:text-red-400'}`}>
                        {stock.change > 0 ? '+' : ''}{stock.changePercent}%
                    </span>
                </div>
              </div>
            ))}
          </div>

          {/* Main Chart Area */}
          <div className="lg:col-span-3 space-y-6">
            {selectedStock && (
              <>
                {/* Header & Stats */}
                <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 p-6">
                    <div className="flex flex-col md:flex-row justify-between md:items-center mb-6 gap-4">
                        <div>
                            <div className="flex items-center gap-3">
                                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">{selectedStock.name}</h2>
                                <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-mono text-sm border border-slate-200 dark:border-slate-700">{selectedStock.symbol}</span>
                            </div>
                            <div className="flex items-center gap-2 mt-1 text-slate-500 dark:text-slate-400 text-sm">
                                <span className="flex items-center gap-1"><Activity size={14}/> Real-time Data</span>
                                <span>•</span>
                                <span>Range: {timeRange}</span>
                            </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-3 items-center">
                            {/* Visibility Controls */}
                            <div className="flex bg-slate-100 dark:bg-slate-800 rounded-lg p-1 gap-1">
                                <button
                                    onClick={() => setShowPrice(!showPrice)}
                                    className={`px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wide transition-all flex items-center gap-2 ${showPrice ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}
                                >
                                    {showPrice ? <Eye size={14} /> : <EyeOff size={14} />} Price
                                </button>
                                <button
                                    onClick={() => setShowVolume(!showVolume)}
                                    className={`px-3 py-1.5 rounded-md text-xs font-bold uppercase tracking-wide transition-all flex items-center gap-2 ${showVolume ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-sm' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'}`}
                                >
                                    {showVolume ? <BarChart2 size={14} /> : <BarChart2 size={14} className="opacity-50"/>} Vol
                                </button>
                            </div>

                            <button 
                                onClick={handleAnalyze}
                                disabled={isAnalyzing}
                                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all disabled:opacity-70 font-medium"
                            >
                                {isAnalyzing ? <Loader2 size={18} className="animate-spin" /> : <Sparkles size={18} />}
                                <span>AI Forecast</span>
                            </button>
                        </div>
                    </div>

                    {/* Key Statistics Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700">
                            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold flex items-center gap-1"><DollarSign size={12}/> Price</p>
                            <p className="text-lg font-mono font-bold text-slate-900 dark:text-white">{selectedStock.price.toLocaleString()}</p>
                        </div>
                        <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700">
                            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold flex items-center gap-1"><PieChart size={12}/> Market Cap</p>
                            <p className="text-lg font-mono font-bold text-slate-900 dark:text-white">{selectedStock.marketCap}</p>
                        </div>
                        <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700">
                            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold flex items-center gap-1"><BarChart2 size={12}/> Volume</p>
                            <p className="text-lg font-mono font-bold text-slate-900 dark:text-white">{selectedStock.volume}</p>
                        </div>
                        <div className="p-3 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-100 dark:border-slate-700">
                            <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-bold flex items-center gap-1"><Activity size={12}/> P/E Ratio</p>
                            <p className="text-lg font-mono font-bold text-slate-900 dark:text-white">{selectedStock.peRatio || 'N/A'}</p>
                        </div>
                    </div>

                    {/* AI Analysis Result */}
                    {aiAnalysis && (
                        <div className="mb-6 p-4 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-800 rounded-xl animate-fade-in relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10"><Sparkles size={100} className="text-indigo-500"/></div>
                            <h4 className="text-indigo-800 dark:text-indigo-300 font-bold text-sm mb-2 flex items-center gap-2 relative z-10"><Sparkles size={14}/> Gemini Market Insight</h4>
                            <p className="text-slate-800 dark:text-slate-200 text-sm leading-relaxed relative z-10">{aiAnalysis}</p>
                        </div>
                    )}

                    {/* Chart Container */}
                    <div className="h-[450px] w-full relative">
                        {chartLoading && (
                            <div className="absolute inset-0 bg-white/80 dark:bg-slate-900/80 z-10 flex items-center justify-center">
                                <Loader2 className="animate-spin text-brand-primary" size={32} />
                            </div>
                        )}
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <defs>
                                  <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                                  </linearGradient>
                                </defs>
                                {/* Grid with conditional stroke handled implicitly by CSS overrides via props in complex apps, but hardcoding opacity usually works for both modes, or we rely on specific stroke color */}
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#64748b" strokeOpacity={0.2} />
                                <XAxis 
                                    dataKey="time" 
                                    tickLine={false} 
                                    axisLine={false} 
                                    tick={{fontSize: 11, fill: '#94a3b8'}} 
                                    minTickGap={30}
                                />
                                <YAxis 
                                    yAxisId="price"
                                    domain={['auto', 'auto']} 
                                    orientation="right" 
                                    tickLine={false}
                                    axisLine={false}
                                    tick={{fontSize: 11, fill: '#64748b'}} 
                                    tickFormatter={(val) => val.toLocaleString()}
                                    hide={!showPrice}
                                />
                                <YAxis 
                                    yAxisId="volume"
                                    orientation="left"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={false}
                                    domain={[0, 'dataMax * 4']}
                                    hide={!showVolume} 
                                />
                                <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#cbd5e1', strokeWidth: 1 }} />
                                
                                <Bar 
                                    dataKey="volume" 
                                    yAxisId="volume" 
                                    fill="#94a3b8" 
                                    fillOpacity={0.4}
                                    barSize={4}
                                    radius={[2, 2, 0, 0]}
                                    hide={!showVolume}
                                />

                                <Area 
                                    type="monotone" 
                                    dataKey="close" 
                                    yAxisId="price"
                                    stroke="#3b82f6" 
                                    strokeWidth={2}
                                    fillOpacity={1} 
                                    fill="url(#colorPrice)"
                                    hide={!showPrice} 
                                />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                    
                    {/* Time Range Selector */}
                    <div className="flex justify-center mt-6 gap-2">
                        {['1D', '1W', '1M', '1Y'].map((range) => (
                            <button 
                                key={range} 
                                onClick={() => setTimeRange(range)}
                                className={`px-4 py-1.5 text-xs font-bold rounded-full transition-all duration-200 ${
                                    timeRange === range 
                                        ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-md transform scale-105' 
                                        : 'text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 hover:text-slate-900 dark:hover:text-white'
                                }`}
                            >
                                {range}
                            </button>
                        ))}
                    </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};