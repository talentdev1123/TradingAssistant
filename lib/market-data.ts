"use client";

import { useState, useEffect } from "react";
import {
  MarketData,
  PortfolioUpdate,
  AIInsight,
  TradeAlert,
} from "./websocket";

// Mock data generators for development
export class MockMarketDataService {
  private symbols = [
    "BTC",
    "ETH",
    "AAPL",
    "TSLA",
    "NVDA",
    "GOOGL",
    "MSFT",
    "AMZN",
  ];
  private isRunning = false;
  private intervals: Map<string, NodeJS.Timeout> = new Map();

  start() {
    if (this.isRunning) return;
    this.isRunning = true;

    // Generate market data for each symbol
    this.symbols.forEach((symbol) => {
      this.generateMarketData(symbol);
    });
  }

  stop() {
    this.isRunning = false;
    this.intervals.forEach((interval) => clearInterval(interval));
    this.intervals.clear();
  }

  private generateMarketData(symbol: string) {
    const basePrice = this.getBasePrice(symbol);
    let currentPrice = basePrice;
    let lastUpdate = Date.now();

    const interval = setInterval(() => {
      if (!this.isRunning) return;

      // Simulate price movement
      const volatility = 0.02; // 2% volatility
      const change = (Math.random() - 0.5) * volatility;
      const newPrice = currentPrice * (1 + change);

      const changeAmount = newPrice - currentPrice;
      const changePercent = (changeAmount / currentPrice) * 100;
      const volume = Math.floor(Math.random() * 1000000) + 100000;

      const marketData: MarketData = {
        symbol,
        price: Math.round(newPrice * 100) / 100,
        change: Math.round(changeAmount * 100) / 100,
        changePercent: Math.round(changePercent * 100) / 100,
        volume,
        timestamp: Date.now(),
      };

      // Emit market data event
      this.emitMarketData(marketData);

      currentPrice = newPrice;
      lastUpdate = Date.now();
    }, 1000 + Math.random() * 2000); // Random interval between 1-3 seconds

    this.intervals.set(symbol, interval);
  }

  private getBasePrice(symbol: string): number {
    const prices: { [key: string]: number } = {
      BTC: 45000,
      ETH: 3200,
      AAPL: 190,
      TSLA: 240,
      NVDA: 450,
      GOOGL: 125,
      MSFT: 380,
      AMZN: 150,
    };
    return prices[symbol] || 100;
  }

  private emitMarketData(data: MarketData) {
    // In a real app, this would emit to WebSocket
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("marketData", { detail: data }));
    }
  }

  // Generate portfolio updates
  generatePortfolioUpdate(): PortfolioUpdate {
    const baseValue = 125430.5;
    const change = (Math.random() - 0.5) * 2000; // Random change up to ±1000
    const newValue = baseValue + change;
    const changePercent = (change / baseValue) * 100;
    const totalGain = 15430.5;
    const totalGainPercent = 14.02;

    return {
      totalValue: Math.round(newValue * 100) / 100,
      dayChange: Math.round(change * 100) / 100,
      dayChangePercent: Math.round(changePercent * 100) / 100,
      totalGain,
      totalGainPercent,
      timestamp: Date.now(),
    };
  }

  // Generate AI insights
  generateAIInsight(): AIInsight {
    const types: AIInsight["type"][] = [
      "prediction",
      "risk",
      "opportunity",
      "alert",
    ];
    const priorities: AIInsight["priority"][] = ["low", "medium", "high"];

    const insights = [
      {
        prediction: {
          title: "Market Direction Prediction",
          message:
            "AI predicts bullish trend for next 30 days based on technical indicators and market sentiment",
        },
        risk: {
          title: "Portfolio Risk Alert",
          message:
            "High volatility detected in technology sector. Consider rebalancing portfolio allocation",
        },
        opportunity: {
          title: "Trading Opportunity",
          message:
            "Strong buy signal detected for NVDA based on earnings momentum and AI sector growth",
        },
        alert: {
          title: "Price Alert Triggered",
          message:
            "BTC has reached your target price of $45,000. Consider taking profits or adjusting stop loss",
        },
      },
    ];

    const type = types[Math.floor(Math.random() * types.length)];
    const insight = insights[0][type];
    const priority = priorities[Math.floor(Math.random() * priorities.length)];

    return {
      id: `insight_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type,
      title: insight.title,
      message: insight.message,
      confidence: Math.floor(Math.random() * 30) + 70, // 70-100%
      priority,
      timestamp: Date.now(),
    };
  }

  // Generate trade alerts
  generateTradeAlert(): TradeAlert {
    const symbols = ["BTC", "ETH", "AAPL", "TSLA", "NVDA"];
    const actions: TradeAlert["action"][] = ["buy", "sell", "hold"];
    const reasons = [
      "Strong technical indicators suggest upward momentum",
      "Overbought conditions detected, consider profit taking",
      "Support level holding, maintain current position",
      "Breakout pattern confirmed, enter long position",
      "Resistance level reached, consider short position",
    ];

    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    const action = actions[Math.floor(Math.random() * actions.length)];
    const reason = reasons[Math.floor(Math.random() * reasons.length)];
    const basePrice = this.getBasePrice(symbol);
    const price = basePrice * (0.95 + Math.random() * 0.1); // ±5% from base

    return {
      id: `alert_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      symbol,
      action,
      price: Math.round(price * 100) / 100,
      reason,
      confidence: Math.floor(Math.random() * 25) + 75, // 75-100%
      timestamp: Date.now(),
    };
  }
}

// Real-time data hooks with mock data fallback
export function useRealtimeMarketData(symbols: string[]) {
  const [marketData, setMarketData] = useState<Map<string, MarketData>>(
    new Map()
  );
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Check if we have WebSocket connection
    const wsUrl = process.env.NEXT_PUBLIC_WS_URL;
    const hasWebSocket = wsUrl && wsUrl !== "ws://localhost:8080";

    if (hasWebSocket) {
      // Use real WebSocket connection
      setIsConnected(true);
      // WebSocket logic would go here
    } else {
      // Use mock data for development
      setIsConnected(true);
      const mockService = new MockMarketDataService();
      mockService.start();

      // Listen for mock data events
      const handleMarketData = (event: CustomEvent<MarketData>) => {
        setMarketData(
          (prev) => new Map(prev.set(event.detail.symbol, event.detail))
        );
      };

      window.addEventListener("marketData", handleMarketData as EventListener);

      return () => {
        mockService.stop();
        window.removeEventListener(
          "marketData",
          handleMarketData as EventListener
        );
      };
    }
  }, [symbols.join(",")]);

  return { marketData, isConnected };
}

export function useRealtimePortfolio() {
  const [portfolioData, setPortfolioData] = useState<PortfolioUpdate | null>(
    null
  );
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const wsUrl = process.env.NEXT_PUBLIC_WS_URL;
    const hasWebSocket = wsUrl && wsUrl !== "ws://localhost:8080";

    if (hasWebSocket) {
      setIsConnected(true);
      // Real WebSocket logic
    } else {
      // Mock data
      setIsConnected(true);
      const mockService = new MockMarketDataService();

      // Generate initial data
      setPortfolioData(mockService.generatePortfolioUpdate());

      // Update every 5 seconds
      const interval = setInterval(() => {
        setPortfolioData(mockService.generatePortfolioUpdate());
      }, 5000);

      return () => clearInterval(interval);
    }
  }, []);

  return { portfolioData, isConnected };
}

export function useRealtimeAIInsights() {
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const wsUrl = process.env.NEXT_PUBLIC_WS_URL;
    const hasWebSocket = wsUrl && wsUrl !== "ws://localhost:8080";

    if (hasWebSocket) {
      setIsConnected(true);
      // Real WebSocket logic
    } else {
      // Mock data
      setIsConnected(true);
      const mockService = new MockMarketDataService();

      // Generate initial insights
      const initialInsights = Array.from({ length: 5 }, () =>
        mockService.generateAIInsight()
      );
      setInsights(initialInsights);

      // Add new insights every 30 seconds
      const interval = setInterval(() => {
        const newInsight = mockService.generateAIInsight();
        setInsights((prev) => [newInsight, ...prev.slice(0, 49)]);
      }, 30000);

      return () => clearInterval(interval);
    }
  }, []);

  return { insights, isConnected };
}

export function useRealtimeTradeAlerts() {
  const [alerts, setAlerts] = useState<TradeAlert[]>([]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const wsUrl = process.env.NEXT_PUBLIC_WS_URL;
    const hasWebSocket = wsUrl && wsUrl !== "ws://localhost:8080";

    if (hasWebSocket) {
      setIsConnected(true);
      // Real WebSocket logic
    } else {
      // Mock data
      setIsConnected(true);
      const mockService = new MockMarketDataService();

      // Generate initial alerts
      const initialAlerts = Array.from({ length: 3 }, () =>
        mockService.generateTradeAlert()
      );
      setAlerts(initialAlerts);

      // Add new alerts every 45 seconds
      const interval = setInterval(() => {
        const newAlert = mockService.generateTradeAlert();
        setAlerts((prev) => [newAlert, ...prev.slice(0, 19)]);
      }, 45000);

      return () => clearInterval(interval);
    }
  }, []);

  return { alerts, isConnected };
}

// Utility functions
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(price);
}

export function formatChange(change: number, changePercent: number): string {
  const sign = change >= 0 ? "+" : "";
  return `${sign}${formatPrice(change)} (${sign}${changePercent.toFixed(2)}%)`;
}

export function formatVolume(volume: number): string {
  if (volume >= 1000000) {
    return `${(volume / 1000000).toFixed(1)}M`;
  } else if (volume >= 1000) {
    return `${(volume / 1000).toFixed(1)}K`;
  }
  return volume.toString();
}

export function getChangeColor(change: number): string {
  if (change > 0) return "text-green-600";
  if (change < 0) return "text-red-600";
  return "text-slate-600";
}

export function getChangeBgColor(change: number): string {
  if (change > 0) return "bg-green-100";
  if (change < 0) return "bg-red-100";
  return "bg-slate-100";
}
