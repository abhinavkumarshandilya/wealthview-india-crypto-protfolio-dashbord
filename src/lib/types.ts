export interface Holding {
  symbol: string;
  name: string;
  quantity: number;
  avgPrice: number;
  currentPrice: number;
  sector: string;
  marketCap: 'Large' | 'Mid' | 'Small';
  value: number;
  gainLoss: number;
  gainLossPercent: number;
}

export interface Allocation {
  [key: string]: {
    value: number;
    percentage: number;
  };
}

export interface PortfolioAllocation {
  bySector: Allocation;
  byMarketCap: Allocation;
}

export interface PerformanceDataPoint {
  date: string;
  portfolio: number;
  nifty50: number;
  gold: number;
}

export interface Returns {
  '1month': number;
  '3months': number;
  '1year': number;
}

export interface PortfolioPerformance {
  timeline: PerformanceDataPoint[];
  returns: {
    portfolio: Returns;
    nifty50: Returns;
    gold: Returns;
  };
}

export interface Performer {
  symbol: string;
  name: string;
  gainPercent: number;
}

export interface PortfolioSummary {
  totalValue: number;
  totalInvested: number;
  totalGainLoss: number;
  totalGainLossPercent: number;
  topPerformer: Performer;
  worstPerformer: Performer;
  diversificationScore: number;
  riskLevel: 'Low' | 'Moderate' | 'High';
  holdingsCount: number;
}
