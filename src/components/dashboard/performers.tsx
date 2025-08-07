"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { type PortfolioSummary } from "@/lib/types";
import { ArrowDown, ArrowUp, Bot, ShieldCheck, TrendingDown, TrendingUp } from "lucide-react";
import { useEffect, useState } from "react";
import { getInsightSummary } from "@/app/actions";
import { Skeleton } from "../ui/skeleton";
import { Badge } from "../ui/badge";

interface PerformersProps {
  summary: PortfolioSummary;
}

export function Performers({ summary }: PerformersProps) {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchInsight() {
      setLoading(true);
      const summaryText = await getInsightSummary(summary);
      setInsight(summaryText);
      setLoading(false);
    }
    fetchInsight();
  }, [summary]);


  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle>Key Insights</CardTitle>
        <CardDescription>
          Top movers and portfolio characteristics.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between">
        <div>
          <div className="mb-4 flex items-start gap-4 rounded-lg border p-4">
              <TrendingUp className="h-6 w-6 text-green-500" />
              <div>
                  <p className="text-sm text-muted-foreground">Top Performer</p>
                  <p className="font-semibold">{summary.topPerformer.name}</p>
                  <p className="text-sm font-bold text-green-600">
                      +{summary.topPerformer.gainPercent.toFixed(2)}%
                  </p>
              </div>
          </div>

          <div className="mb-6 flex items-start gap-4 rounded-lg border p-4">
              <TrendingDown className="h-6 w-6 text-red-500" />
              <div>
                  <p className="text-sm text-muted-foreground">Worst Performer</p>
                  <p className="font-semibold">{summary.worstPerformer.name}</p>
                  <p className={`text-sm font-bold ${summary.worstPerformer.gainPercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {summary.worstPerformer.gainPercent.toFixed(2)}%
                  </p>
              </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-center">
             <div>
                <p className="text-sm text-muted-foreground">Diversification</p>
                <Badge variant="secondary" className="text-base font-bold text-primary">
                  {summary.diversificationScore}/10
                </Badge>
             </div>
             <div>
                <p className="text-sm text-muted-foreground">Risk Level</p>
                <Badge variant={summary.riskLevel === 'Moderate' ? 'default' : 'destructive'} className="text-base font-bold bg-accent text-accent-foreground">
                  {summary.riskLevel}
                </Badge>
             </div>
          </div>
        </div>

        <div className="mt-6">
          <div className="flex items-center gap-2 text-primary mb-2">
            <Bot className="h-5 w-5"/>
            <h4 className="font-semibold">AI Commentary</h4>
          </div>
           {loading ? (
             <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-3/4" />
             </div>
           ) : (
            <p className="text-sm text-muted-foreground italic">
                "{insight}"
            </p>
           )}
        </div>
      </CardContent>
    </Card>
  );
}
