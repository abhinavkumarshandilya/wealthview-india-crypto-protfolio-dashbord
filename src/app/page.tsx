import { AllocationCharts } from "@/components/dashboard/allocation-charts";
import { HoldingsTable } from "@/components/dashboard/holdings-table";
import { OverviewCards } from "@/components/dashboard/overview-cards";
import { PerformanceChart } from "@/components/dashboard/performance-chart";
import { Performers } from "@/components/dashboard/performers";
import { Logo } from "@/components/icons/logo";
import {
  type PortfolioAllocation,
  type PortfolioPerformance,
  type PortfolioSummary,
  type Holding,
} from "@/lib/types";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";

async function getData(): Promise<{
  summary: PortfolioSummary;
  holdings: Holding[];
  allocation: PortfolioAllocation;
  performance: PortfolioPerformance;
}> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:9002";

  const [summaryRes, holdingsRes, allocationRes, performanceRes] =
    await Promise.all([
      fetch(`${baseUrl}/api/portfolio/summary`, { cache: "no-store" }),
      fetch(`${baseUrl}/api/portfolio/holdings`, { cache: "no-store" }),
      fetch(`${baseUrl}/api/portfolio/allocation`, { cache: "no-store" }),
      fetch(`${baseUrl}/api/portfolio/performance`, { cache: "no-store" }),
    ]);

  if (
    !summaryRes.ok ||
    !holdingsRes.ok ||
    !allocationRes.ok ||
    !performanceRes.ok
  ) {
    throw new Error("Failed to fetch portfolio data");
  }

  const [summary, holdings, allocation, performance] = await Promise.all([
    summaryRes.json(),
    holdingsRes.json(),
    allocationRes.json(),
    performanceRes.json(),
  ]);

  return { summary, holdings, allocation, performance };
}

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
          <div className="flex items-center gap-2">
            <Logo />
            <h1 className="text-2xl font-bold text-primary font-headline">
              WealthView
            </h1>
          </div>
        </div>
      </header>
      <main className="flex-1">
        <div className="container py-8">
          <Suspense fallback={<DashboardSkeleton />}>
            <Dashboard />
          </Suspense>
        </div>
      </main>
    </div>
  );
}

async function Dashboard() {
  const { summary, holdings, allocation, performance } = await getData();

  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12">
        <OverviewCards summary={summary} />
      </div>
      <div className="col-span-12 lg:col-span-8">
        <PerformanceChart performance={performance} />
      </div>
      <div className="col-span-12 lg:col-span-4">
        <AllocationCharts allocation={allocation} />
      </div>
      <div className="col-span-12 lg:col-span-8">
        <HoldingsTable holdings={holdings} />
      </div>
      <div className="col-span-12 lg:col-span-4">
        <Performers summary={summary} />
      </div>
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="grid grid-cols-12 gap-6">
      <div className="col-span-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Skeleton className="h-32" />
        <Skeleton className="h-32" />
        <Skeleton className="h-32" />
        <Skeleton className="h-32" />
      </div>
      <div className="col-span-12 lg:col-span-8">
        <Skeleton className="h-[450px]" />
      </div>
      <div className="col-span-12 lg:col-span-4">
        <Skeleton className="h-[450px]" />
      </div>
      <div className="col-span-12 lg:col-span-8">
        <Skeleton className="h-[400px]" />
      </div>
      <div className="col-span-12 lg:col-span-4">
        <Skeleton className="h-[400px]" />
      </div>
    </div>
  );
}
