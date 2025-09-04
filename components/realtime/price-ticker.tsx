"use client";

import { useState, useEffect } from "react";
import {
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  TrendingDown,
} from "lucide-react";
import { MarketData } from "@/lib/websocket";
import { formatPrice, formatChange, getChangeColor } from "@/lib/market-data";

interface PriceTickerProps {
  symbol: string;
  marketData?: MarketData;
  showChange?: boolean;
  showVolume?: boolean;
  size?: "sm" | "md" | "lg";
  animated?: boolean;
}

export function PriceTicker({
  symbol,
  marketData,
  showChange = true,
  showVolume = false,
  size = "md",
  animated = true,
}: PriceTickerProps) {
  const [prevPrice, setPrevPrice] = useState<number | null>(null);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (marketData && prevPrice !== null) {
      setIsUpdating(true);
      const timer = setTimeout(() => setIsUpdating(false), 1000);
      return () => clearTimeout(timer);
    }
    if (marketData) {
      setPrevPrice(marketData.price);
    }
  }, [marketData?.price, prevPrice]);

  if (!marketData) {
    return (
      <div
        className={`flex items-center gap-2 ${
          size === "sm" ? "text-sm" : size === "lg" ? "text-lg" : "text-base"
        }`}
      >
        <div className="w-16 h-4 bg-slate-200 rounded animate-pulse"></div>
        <div className="w-12 h-4 bg-slate-200 rounded animate-pulse"></div>
      </div>
    );
  }

  const sizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg",
  };

  const iconSize = {
    sm: "h-3 w-3",
    md: "h-4 w-4",
    lg: "h-5 w-5",
  };

  return (
    <div className={`flex items-center gap-2 ${sizeClasses[size]}`}>
      <div className="font-mono font-semibold">
        {formatPrice(marketData.price)}
      </div>

      {showChange && (
        <div
          className={`flex items-center gap-1 ${getChangeColor(
            marketData.change
          )} ${animated && isUpdating ? "animate-pulse" : ""}`}
        >
          {marketData.change >= 0 ? (
            <ArrowUpRight className={iconSize[size]} />
          ) : (
            <ArrowDownRight className={iconSize[size]} />
          )}
          <span className="font-medium">
            {formatChange(marketData.change, marketData.changePercent)}
          </span>
        </div>
      )}

      {showVolume && (
        <div className="text-slate-500 text-xs">
          Vol: {marketData.volume.toLocaleString()}
        </div>
      )}
    </div>
  );
}

interface MarketTickerProps {
  symbols: string[];
  marketData: Map<string, MarketData>;
  className?: string;
}

export function MarketTicker({
  symbols,
  marketData,
  className = "",
}: MarketTickerProps) {
  return (
    <div className={`flex items-center gap-6 overflow-x-auto ${className}`}>
      {symbols.map((symbol) => {
        const data = marketData.get(symbol);
        return (
          <div key={symbol} className="flex items-center gap-2 min-w-0">
            <span className="font-semibold text-slate-600">{symbol}</span>
            <PriceTicker
              symbol={symbol}
              marketData={data}
              size="sm"
              showChange={true}
            />
          </div>
        );
      })}
    </div>
  );
}
