"use client";

import { Line, LineChart, CartesianGrid, XAxis, Tooltip, YAxis, Legend } from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { type PortfolioPerformance } from "@/lib/types";

interface PerformanceChartProps {
  performance: PortfolioPerformance;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    notation: "compact",
    compactDisplay: "short",
  }).format(value);
}
const formatIndex = (value: number) => value.toLocaleString('en-IN');


export function PerformanceChart({ performance }: PerformanceChartProps) {
  const chartData = performance.timeline.map(item => ({
    ...item,
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
  }));

  return (
    <Card>
      <CardHeader>
        <CardTitle>Performance Comparison</CardTitle>
        <CardDescription>
          Historical performance vs. Nifty 50 and Gold.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={{}} className="h-[350px] w-full">
          <LineChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
             <XAxis 
              dataKey="date" 
              tickLine={false} 
              axisLine={false}
              tickMargin={8}
              fontSize={12}
            />
             <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={formatCurrency}
              yAxisId="left"
              />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              tickFormatter={formatIndex}
              orientation="right"
              yAxisId="right"
            />
            <Tooltip
              content={
                <ChartTooltipContent
                  indicator="line"
                  labelFormatter={(label, payload) => {
                    return payload?.[0]?.payload.date;
                  }}
                   formatter={(value, name) => {
                    const formattedValue = (name === "portfolio") ? formatCurrency(value as number) : formatIndex(value as number);
                    return [formattedValue, name.charAt(0).toUpperCase() + name.slice(1)];
                  }}
                />
              }
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="portfolio"
              stroke="hsl(var(--chart-1))"
              strokeWidth={2}
              dot={false}
              yAxisId="left"
            />
            <Line
              type="monotone"
              dataKey="nifty50"
              stroke="hsl(var(--chart-2))"
              strokeWidth={2}
              dot={false}
              yAxisId="right"
            />
            <Line
              type="monotone"
              dataKey="gold"
              stroke="hsl(var(--chart-3))"
              strokeWidth={2}
              dot={false}
              yAxisId="right"
            />
          </LineChart>
        </ChartContainer>

        <div className="mt-6 grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-sm text-muted-foreground">1M Returns</p>
              <p className={`font-semibold ${performance.returns.portfolio["1month"] > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {performance.returns.portfolio["1month"].toFixed(2)}%
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">3M Returns</p>
              <p className={`font-semibold ${performance.returns.portfolio["3months"] > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {performance.returns.portfolio["3months"].toFixed(2)}%
              </p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">1Y Returns</p>
              <p className={`font-semibold ${performance.returns.portfolio["1year"] > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {performance.returns.portfolio["1year"].toFixed(2)}%
              </p>
            </div>
        </div>

      </CardContent>
    </Card>
  );
}
