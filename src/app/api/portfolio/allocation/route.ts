import { NextResponse } from 'next/server';
import holdingsData from '@/data/holdings.json';
import { type Allocation } from '@/lib/types';

export async function GET() {
  try {
    const totalValue = holdingsData.reduce((acc, holding) => acc + (holding.quantity * holding.currentPrice), 0);

    const bySector = holdingsData.reduce((acc: Allocation, holding) => {
        const value = holding.quantity * holding.currentPrice;
        if (!acc[holding.sector]) {
            acc[holding.sector] = { value: 0, percentage: 0 };
        }
        acc[holding.sector].value += value;
        return acc;
    }, {});

    Object.keys(bySector).forEach(sector => {
        bySector[sector].percentage = (bySector[sector].value / totalValue) * 100;
    });
    
    const byMarketCap = holdingsData.reduce((acc: Allocation, holding) => {
        const value = holding.quantity * holding.currentPrice;
        if (!acc[holding.marketCap]) {
            acc[holding.marketCap] = { value: 0, percentage: 0 };
        }
        acc[holding.marketCap].value += value;
        return acc;
    }, {});

    Object.keys(byMarketCap).forEach(marketCap => {
        byMarketCap[marketCap].percentage = (byMarketCap[marketCap].value / totalValue) * 100;
    });

    return NextResponse.json({ bySector, byMarketCap });
  } catch (error) {
     return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
