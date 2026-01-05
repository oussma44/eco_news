import { Article, StockData, Post, OHLCData } from '../types';

// Data Generator Helper
const generateOHLCData = (startPrice: number, points: number, intervalMinutes: number): OHLCData[] => {
  let currentPrice = startPrice;
  const data: OHLCData[] = [];
  const now = new Date();
  
  // Generate data going back in time
  for (let i = points - 1; i >= 0; i--) {
    const date = new Date(now.getTime() - i * intervalMinutes * 60 * 1000);
    
    // Format Time based on interval
    let timeStr;
    if (intervalMinutes < 60) {
        timeStr = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (intervalMinutes < 1440) {
        timeStr = date.toLocaleDateString([], { weekday: 'short', hour: 'numeric' });
    } else {
        timeStr = date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }

    // Volatility simulation
    const volatility = currentPrice * 0.01; // 1% volatility
    const change = (Math.random() - 0.5) * volatility;
    
    const open = currentPrice;
    const close = open + change;
    
    // Create realistic high/low wicks
    const high = Math.max(open, close) + Math.random() * (volatility * 0.4);
    const low = Math.min(open, close) - Math.random() * (volatility * 0.4);
    
    const volume = Math.floor(Math.random() * 1000000) + 100000;

    data.push({
      time: timeStr,
      open,
      high,
      low,
      close,
      volume
    });

    // Next candle starts at this candle's close (mostly)
    currentPrice = close;
  }
  return data;
};

// Mock Database State
const articles: Article[] = [
  {
    id: '1',
    title: "Global Markets Rally Following Fed Announcement",
    summary: "Major indices hit record highs as the Federal Reserve signals a pause in rate hikes, boosting investor confidence across sectors.",
    content: "Global markets experienced a significant rally today immediately following the Federal Reserve's latest announcement. In a widely anticipated move, the central bank signaled a definitive pause in its aggressive interest rate hiking campaign, citing cooling inflation data and a stabilizing labor market.\n\nThe S&P 500 jumped 1.5% within minutes of the press release, while the tech-heavy Nasdaq surged nearly 2%. Analysts suggest that this pivot could mark the beginning of a sustained bull run, as borrowing costs are expected to plateau. \"The era of tightening is effectively over,\" stated Maria Gonzalez, Chief Strategist at Meridian Capital. \"Investors are now pricing in potential rate cuts by late next year.\"\n\nSector-wise, technology and consumer discretionary stocks led the gains, while defensive sectors like utilities lagged slightly. European and Asian markets also reacted positively, with the DAX and Nikkei posting strong gains in overnight trading. However, experts warn that while the pause is welcome, the full economic impact of the past year's rates has yet to be fully felt.",
    category: 'Market',
    imageUrl: 'https://picsum.photos/800/400?random=1',
    timestamp: '2 hours ago',
    author: 'Sarah Jenkins',
    isPremium: false
  },
  {
    id: '2',
    title: "Crypto Volatility Returns: Bitcoin Tests Resistance",
    summary: "Digital assets are seeing renewed volatility as institutional investors weigh in on the latest regulatory frameworks proposed in Europe.",
    content: "After weeks of relative calm, volatility has returned to the cryptocurrency markets with a vengeance. Bitcoin (BTC) tested the crucial resistance level of $65,000 multiple times in the last 24 hours, driven by a mix of speculative trading and institutional maneuvering.\n\nThe catalyst appears to be the leaked draft of the European Union's new crypto-asset regulatory framework (MiCA 2.0). While some provisions introduce stricter reporting requirements for exchanges, others offer clearer pathways for institutional adoption, creating a 'push-pull' dynamic in market sentiment.\n\n\"We are seeing a classic battle between long-term holders and short-term speculators,\" noted Mike Chen, lead crypto analyst at BlockChain Insights. Ethereum and Solana also mirrored Bitcoin's movements, with intraday swings exceeding 5%. As the market digests the regulatory news, traders are advised to brace for a bumpy week ahead.",
    category: 'Crypto',
    imageUrl: 'https://picsum.photos/800/400?random=2',
    timestamp: '4 hours ago',
    author: 'Mike Chen',
    isPremium: true
  },
  {
    id: '3',
    title: "Tech Giants Announce Strategic AI Partnerships",
    summary: "Leading technology firms are forming alliances to accelerate the development of generative AI tools for enterprise solutions.",
    content: "In a move that could reshape the enterprise software landscape, three of Silicon Valley's biggest players announced a strategic alliance focused on Generative AI. The partnership aims to create a unified standard for AI interoperability, allowing businesses to seamlessly integrate tools from different providers.\n\nThe initiative, tentatively titled 'OpenAI Enterprise Alliance', focuses on data privacy, ethical AI deployment, and scalability. This comes as a direct response to growing demand from Fortune 500 companies for robust, secure AI solutions that go beyond simple chatbots.\n\nShares of the involved companies ticked up 3% in pre-market trading. Industry insiders believe this consolidation is necessary to reduce fragmentation in the AI market. \"This is the 'Android moment' for enterprise AI,\" claimed Elena Rodriguez, Senior Tech Editor.",
    category: 'Tech',
    imageUrl: 'https://picsum.photos/800/400?random=3',
    timestamp: '6 hours ago',
    author: 'Elena Rodriguez',
    isPremium: false
  },
  {
    id: '4',
    title: "Oil Prices Stabilize Amidst Supply Chain Concerns",
    summary: "Energy markets remain cautious as geopolitical tensions continue to influence global supply chains.",
    content: "Oil prices stabilized around $85 per barrel on Tuesday as traders balanced concerns over tightening supply against worries about slowing global demand. Tensions in key shipping lanes have added a risk premium to crude futures, though record production outputs from non-OPEC countries have kept a lid on prices.\n\nThe International Energy Agency (IEA) released a report this morning suggesting that demand from emerging markets remains robust, contradicting fears of a global recession. However, logistics constraints continue to plague the sector.\n\n\"The supply chain is fragile, but flexible,\" said David Smith, Energy Sector Head. \"We expect prices to remain range-bound between $80 and $90 for the remainder of the quarter unless we see a significant geopolitical escalation.\"",
    category: 'Global',
    imageUrl: 'https://picsum.photos/800/400?random=4',
    timestamp: '8 hours ago',
    author: 'David Smith',
    isPremium: true
  }
];

// Initial data generation for default view (1 Day)
const stocks: StockData[] = [
  {
    symbol: 'SPX',
    name: 'S&P 500',
    price: 4783.45,
    change: 23.12,
    changePercent: 0.49,
    marketCap: '40.2T',
    volume: '2.1B',
    peRatio: 24.5,
    history: generateOHLCData(4750, 48, 30) // 1 Day, 30 min intervals
  },
  {
    symbol: 'NDAQ',
    name: 'Nasdaq',
    price: 15123.50,
    change: -45.30,
    changePercent: -0.30,
    marketCap: '25.8T',
    volume: '4.5B',
    peRatio: 32.1,
    history: generateOHLCData(15200, 48, 30)
  },
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 64230.00,
    change: 1200.50,
    changePercent: 1.95,
    marketCap: '1.2T',
    volume: '35B',
    peRatio: 0,
    history: generateOHLCData(63000, 48, 30)
  },
  {
    symbol: 'ETH',
    name: 'Ethereum',
    price: 3450.20,
    change: 85.10,
    changePercent: 2.53,
    marketCap: '400B',
    volume: '15B',
    peRatio: 0,
    history: generateOHLCData(3350, 48, 30)
  }
];

const posts: Post[] = [
  {
    id: '101',
    author: 'BullishTrader88',
    content: "Just loaded up on tech stocks before earnings. The AI wave isn't over yet!",
    likes: 45,
    timestamp: '15m ago',
    tags: ['Stocks', 'Tech']
  },
  {
    id: '102',
    author: 'CryptoQueen',
    content: "Does anyone else feel like the resistance level at 65k is too strong right now?",
    likes: 12,
    timestamp: '1h ago',
    tags: ['Crypto', 'Analysis']
  },
  {
    id: '103',
    author: 'ValueInvestor',
    content: "Looking at detailed balance sheets, the renewable sector looks undervalued.",
    likes: 89,
    timestamp: '3h ago',
    tags: ['GreenEnergy', 'LongTerm']
  }
];

// Simulation Service
export const mockDb = {
  getArticles: async (): Promise<Article[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(articles), 800));
  },
  getArticleById: async (id: string): Promise<Article | null> => {
    const article = articles.find(a => a.id === id);
    return new Promise((resolve) => setTimeout(() => resolve(article || null), 400));
  },
  getStocks: async (): Promise<StockData[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(stocks), 600));
  },
  
  // New method to fetch specific range history
  getStockHistory: async (symbol: string, range: string): Promise<OHLCData[]> => {
    const stock = stocks.find(s => s.symbol === symbol);
    const basePrice = stock ? stock.price : 100;
    
    let intervalMinutes = 30;
    let points = 48;

    switch (range) {
      case '1D':
        intervalMinutes = 30; // 30 mins * 48 = 24 hours
        points = 48;
        break;
      case '1W':
        intervalMinutes = 240; // 4 hours * 42 = 7 days
        points = 42;
        break;
      case '1M':
        intervalMinutes = 1440; // 1 day * 30 = 30 days
        points = 30;
        break;
      case '1Y':
        intervalMinutes = 10080; // 1 week * 52 = 1 year
        points = 52;
        break;
      default:
        intervalMinutes = 1440;
        points = 30;
    }

    return new Promise((resolve) => {
        // Simulate network latency
        setTimeout(() => {
            const data = generateOHLCData(basePrice, points, intervalMinutes);
            resolve(data);
        }, 400);
    });
  },

  getPosts: async (): Promise<Post[]> => {
    return new Promise((resolve) => setTimeout(() => resolve(posts), 500));
  },
  addPost: async (content: string, author: string): Promise<Post> => {
    const newPost: Post = {
      id: Math.random().toString(36).substr(2, 9),
      author,
      content,
      likes: 0,
      timestamp: 'Just now',
      tags: ['General']
    };
    posts.unshift(newPost);
    return new Promise((resolve) => setTimeout(() => resolve(newPost), 400));
  }
};