import { NextResponse } from 'next/server';
import holdingsData from '@/data/holdings.json';
import { type Holding, type PortfolioSummary } from '@/lib/types';

export async function GET() {
  try {
    const holdingsWithCalcs: Holding[] = holdingsData.map(h => {
      const value = h.quantity * h.currentPrice;
      const invested = h.quantity * h.avgPrice;
      const gainLoss = value - invested;
      const gainLossPercent = (gainLoss / invested) * 100;
      return { 
        ...h,
        marketCap: h.marketCap as 'Large' | 'Mid' | 'Small',
        value, 
        gainLoss, 
        gainLossPercent 
      };
    });

    const totalValue = holdingsWithCalcs.reduce((acc, h) => acc + h.value, 0);
    const totalInvested = holdingsWithCalcs.reduce((acc, h) => acc + (h.avgPrice * h.quantity), 0);
    const totalGainLoss = totalValue - totalInvested;
    const totalGainLossPercent = (totalGainLoss / totalInvested) * 100;
    
    const sortedByPerformance = [...holdingsWithCalcs].sort((a, b) => b.gainLossPercent - a.gainLossPercent);
    const topPerformer = sortedByPerformance[0];
    const worstPerformer = sortedByPerformance[sortedByPerformance.length - 1];

    const summary: PortfolioSummary = {
      totalValue,
      totalInvested,
      totalGainLoss,
      totalGainLossPercent,
      topPerformer: {
        symbol: topPerformer.symbol,
        name: topPerformer.name,
        gainPercent: topPerformer.gainLossPercent
      },
      worstPerformer: {
        symbol: worstPerformer.symbol,
        name: worstPerformer.name,
        gainPercent: worstPerformer.gainLossPercent
      },
      diversificationScore: 8.2,
      riskLevel: "Moderate",
      holdingsCount: holdingsData.length,
    };

    return NextResponse.json(summary);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
