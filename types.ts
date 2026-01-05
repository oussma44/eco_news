export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: 'Market' | 'Tech' | 'Global' | 'Crypto';
  imageUrl: string;
  timestamp: string;
  author: string;
  isPremium: boolean;
}

export interface OHLCData {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  marketCap: string;
  volume: string;
  peRatio: number;
  history: OHLCData[];
}

export interface Post {
  id: string;
  author: string;
  content: string;
  likes: number;
  timestamp: string;
  tags: string[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  isSubscribed: boolean;
}