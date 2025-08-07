"use client";

import { Pie, PieChart, Cell, Tooltip, Legend } from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { type PortfolioAllocation } from "@/lib/types";
import { useMemo } from "react";

interface AllocationChartsProps {
  allocation: PortfolioAllocation;
}

const COLORS = [
  "hsl(var(--chart-1))",
  "hsl(var(--chart-2))",
  "hsl(var(--chart-3))",
  "hsl(var(--chart-4))",
  "hsl(var(--chart-5))",
  "#82ca9d",
  "#ffc658",
  "#FF8042",
  "#00C49F",
  "#FFBB28",
];

export function AllocationCharts({ allocation }: AllocationChartsProps) {
  const sectorData = useMemo(
    () =>
      Object.entries(allocation.bySector).map(([name, data]) => ({
        name,
        value: +data.value.toFixed(2),
        percentage: data.percentage.toFixed(2),
      })),
    [allocation.bySector]
  );

  const marketCapData = useMemo(
    () =>
      Object.entries(allocation.byMarketCap).map(([name, data]) => ({
        name,
        value: +data.value.toFixed(2),
        percentage: data.percentage.toFixed(2),
      })),
    [allocation.byMarketCap]
  );

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Asset Allocation</CardTitle>
        <CardDescription>
          Distribution by sector and market cap.
        </CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
        <div>
          <h3 className="mb-2 text-center text-sm font-medium text-muted-foreground">
            By Sector
          </h3>
          <ChartContainer config={{}} className="mx-auto aspect-square h-[200px]">
            <PieChart>
              <Tooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    hideLabel
                    formatter={(value, name, props) => (
                      <div className="flex flex-col">
                         <span>{props.payload.name}</span>
                         <span className="font-bold">{props.payload.percentage}%</span>
                      </div>
                    )}
                  />
                }
              />
              <Pie
                data={sectorData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                innerRadius={50}
                fill="#8884d8"
                paddingAngle={2}
              >
                {sectorData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
        </div>
        <div>
           <h3 className="mb-2 text-center text-sm font-medium text-muted-foreground">
            By Market Cap
          </h3>
          <ChartContainer config={{}} className="mx-auto aspect-square h-[200px]">
            <PieChart>
               <Tooltip
                cursor={false}
                content={
                  <ChartTooltipContent
                    hideLabel
                    formatter={(value, name, props) => (
                      <div className="flex flex-col">
                         <span>{props.payload.name} Cap</span>
                         <span className="font-bold">{props.payload.percentage}%</span>
                      </div>
                    )}
                  />
                }
              />
              <Pie
                data={marketCapData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={80}
                innerRadius={50}
                fill="#8884d8"
                paddingAngle={2}
              >
                {marketCapData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}
