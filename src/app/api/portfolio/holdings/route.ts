import { NextResponse } from "next/server";
import holdingsData from "@/data/holdings.json";
import { type Holding } from "@/lib/types";

export async function GET() {
  try {
    const calculatedHoldings: Holding[] = holdingsData.map((holding) => {
      const value = holding.quantity * holding.currentPrice;
      const gainLoss = (holding.currentPrice - holding.avgPrice) * holding.quantity;
      const gainLossPercent = (gainLoss / (holding.avgPrice * holding.quantity)) * 100;

      return {
        ...holding,
        marketCap: holding.marketCap as 'Large' | 'Mid' | 'Small',
        value,
        gainLoss,
        gainLossPercent,
      };
    });

    return NextResponse.json(calculatedHoldings);
  } catch (error) {
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
