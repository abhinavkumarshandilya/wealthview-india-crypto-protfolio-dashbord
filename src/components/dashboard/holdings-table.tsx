"use client";

import { useState, useMemo } from "react";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { type Holding } from "@/lib/types";
import { ArrowUpDown, Search } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";

interface HoldingsTableProps {
  holdings: Holding[];
}

type SortKey = keyof Holding;

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};

export function HoldingsTable({ holdings }: HoldingsTableProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState<{
    key: SortKey;
    direction: "ascending" | "descending";
  } | null>({ key: "value", direction: "descending" });

  const sortedHoldings = useMemo(() => {
    let sortableItems = [...holdings];
    if (sortConfig !== null) {
      sortableItems.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];
        
        if (typeof aValue === 'number' && typeof bValue === 'number') {
          if (aValue < bValue) {
            return sortConfig.direction === "ascending" ? -1 : 1;
          }
          if (aValue > bValue) {
            return sortConfig.direction === "ascending" ? 1 : -1;
          }
        }
        if (typeof aValue === 'string' && typeof bValue === 'string') {
          return sortConfig.direction === 'ascending' ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
        }
        return 0;
      });
    }
    return sortableItems;
  }, [holdings, sortConfig]);

  const filteredHoldings = useMemo(() => {
    return sortedHoldings.filter(
      (holding) =>
        holding.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        holding.symbol.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [sortedHoldings, searchTerm]);
  
  const requestSort = (key: SortKey) => {
    let direction: "ascending" | "descending" = "ascending";
    if (
      sortConfig &&
      sortConfig.key === key &&
      sortConfig.direction === "ascending"
    ) {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  const getSortIndicator = (key: SortKey) => {
    if (!sortConfig || sortConfig.key !== key) return null;
    return sortConfig.direction === 'ascending' ? '▲' : '▼';
  }

  const renderSortableHeader = (key: SortKey, label: string, className?: string) => (
    <TableHead className={cn("cursor-pointer", className)} onClick={() => requestSort(key)}>
      <div className="flex items-center gap-2">
        {label}
        <span className="w-4">{getSortIndicator(key)}</span>
      </div>
    </TableHead>
  );

  return (
    <Card>
      <CardHeader>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>Portfolio Holdings</CardTitle>
            <CardDescription>
              Detailed view of your stock investments.
            </CardDescription>
          </div>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search stocks..."
              className="w-full rounded-lg bg-background pl-8 sm:w-[250px]"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                {renderSortableHeader('name', 'Name')}
                {renderSortableHeader('value', 'Value', 'text-right')}
                {renderSortableHeader('gainLoss', 'Gain/Loss', 'text-right')}
                {renderSortableHeader('gainLossPercent', 'Gain/Loss %', 'text-right')}
                {renderSortableHeader('currentPrice', 'Current Price', 'text-right hidden sm:table-cell')}
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredHoldings.map((holding) => (
                <TableRow key={holding.symbol}>
                  <TableCell>
                    <div className="font-medium">{holding.name}</div>
                    <div className="text-sm text-muted-foreground">
                      {holding.symbol}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    {formatCurrency(holding.value)}
                  </TableCell>
                  <TableCell
                    className={`text-right font-medium ${
                      holding.gainLoss >= 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {formatCurrency(holding.gainLoss)}
                  </TableCell>
                   <TableCell
                    className={`text-right font-medium ${
                      holding.gainLossPercent >= 0 ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {holding.gainLossPercent.toFixed(2)}%
                  </TableCell>
                   <TableCell className="text-right hidden sm:table-cell">
                    {formatCurrency(holding.currentPrice)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
