"use client";

import { useEffect, useRef, useState } from "react";

export interface MarketData {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  timestamp: number;
}

export interface PortfolioUpdate {
  totalValue: number;
  dayChange: number;
  dayChangePercent: number;
  totalGain: number;
  totalGainPercent: number;
  timestamp: number;
}

export interface AIInsight {
  id: string;
  type: "prediction" | "risk" | "opportunity" | "alert";
  title: string;
  message: string;
  confidence: number;
  priority: "low" | "medium" | "high";
  timestamp: number;
}

export interface TradeAlert {
  id: string;
  symbol: string;
  action: "buy" | "sell" | "hold";
  price: number;
  reason: string;
  confidence: number;
  timestamp: number;
}

export class WebSocketService {
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectInterval = 1000;
  private listeners: Map<string, Set<Function>> = new Map();
  private isConnected = false;

  constructor(private url: string) {}

  connect(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        this.ws = new WebSocket(this.url);

        this.ws.onopen = () => {
          console.log("WebSocket connected");
          this.isConnected = true;
          this.reconnectAttempts = 0;
          this.emit("connected");
          resolve();
        };

        this.ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            this.handleMessage(data);
          } catch (error) {
            console.error("Error parsing WebSocket message:", error);
          }
        };

        this.ws.onclose = () => {
          console.log("WebSocket disconnected");
          this.isConnected = false;
          this.emit("disconnected");
          this.handleReconnect();
        };

        this.ws.onerror = (error) => {
          console.error("WebSocket error:", error);
          this.emit("error", error);
          reject(error);
        };
      } catch (error) {
        reject(error);
      }
    });
  }

  private handleReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      console.log(
        `Attempting to reconnect... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`
      );

      setTimeout(() => {
        this.connect().catch(console.error);
      }, this.reconnectInterval * this.reconnectAttempts);
    } else {
      console.error("Max reconnection attempts reached");
      this.emit("maxReconnectAttemptsReached");
    }
  }

  private handleMessage(data: any) {
    const { type, payload } = data;

    switch (type) {
      case "market_data":
        this.emit("marketData", payload);
        break;
      case "portfolio_update":
        this.emit("portfolioUpdate", payload);
        break;
      case "ai_insight":
        this.emit("aiInsight", payload);
        break;
      case "trade_alert":
        this.emit("tradeAlert", payload);
        break;
      case "price_alert":
        this.emit("priceAlert", payload);
        break;
      default:
        console.log("Unknown message type:", type);
    }
  }

  subscribe(event: string, callback: Function) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);

    return () => {
      const listeners = this.listeners.get(event);
      if (listeners) {
        listeners.delete(callback);
        if (listeners.size === 0) {
          this.listeners.delete(event);
        }
      }
    };
  }

  private emit(event: string, data?: any) {
    const listeners = this.listeners.get(event);
    if (listeners) {
      listeners.forEach((callback) => callback(data));
    }
  }

  send(data: any) {
    if (this.ws && this.isConnected) {
      this.ws.send(JSON.stringify(data));
    } else {
      console.warn("WebSocket not connected");
    }
  }

  subscribeToSymbol(symbol: string) {
    this.send({
      type: "subscribe",
      symbol: symbol,
    });
  }

  unsubscribeFromSymbol(symbol: string) {
    this.send({
      type: "unsubscribe",
      symbol: symbol,
    });
  }

  requestPortfolioUpdate() {
    this.send({
      type: "get_portfolio",
    });
  }

  requestMarketData(symbols: string[]) {
    this.send({
      type: "get_market_data",
      symbols: symbols,
    });
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
    this.isConnected = false;
  }

  getConnectionStatus() {
    return this.isConnected;
  }
}

// React hook for WebSocket
export function useWebSocket(url: string) {
  const [isConnected, setIsConnected] = useState(false);
  const [wsService, setWsService] = useState<WebSocketService | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const service = new WebSocketService(url);
    setWsService(service);

    const unsubscribeConnected = service.subscribe("connected", () => {
      setIsConnected(true);
      setError(null);
    });

    const unsubscribeDisconnected = service.subscribe("disconnected", () => {
      setIsConnected(false);
    });

    const unsubscribeError = service.subscribe("error", (err: any) => {
      setError(err.message || "WebSocket connection error");
    });

    service.connect().catch((err) => {
      setError(err.message || "Failed to connect to WebSocket");
    });

    return () => {
      unsubscribeConnected();
      unsubscribeDisconnected();
      unsubscribeError();
      service.disconnect();
    };
  }, [url]);

  return { wsService, isConnected, error };
}

// React hook for market data
export function useMarketData(symbols: string[]) {
  const [marketData, setMarketData] = useState<Map<string, MarketData>>(
    new Map()
  );
  const { wsService, isConnected } = useWebSocket(
    process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:8080"
  );

  useEffect(() => {
    if (!wsService || !isConnected) return;

    const unsubscribe = wsService.subscribe(
      "marketData",
      (data: MarketData) => {
        setMarketData((prev) => new Map(prev.set(data.symbol, data)));
      }
    );

    // Request initial data
    wsService.requestMarketData(symbols);

    // Subscribe to each symbol
    symbols.forEach((symbol) => {
      wsService.subscribeToSymbol(symbol);
    });

    return () => {
      unsubscribe();
      symbols.forEach((symbol) => {
        wsService.unsubscribeFromSymbol(symbol);
      });
    };
  }, [wsService, isConnected, symbols.join(",")]);

  return { marketData, isConnected };
}

// React hook for portfolio updates
export function usePortfolioUpdates() {
  const [portfolioData, setPortfolioData] = useState<PortfolioUpdate | null>(
    null
  );
  const { wsService, isConnected } = useWebSocket(
    process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:8080"
  );

  useEffect(() => {
    if (!wsService || !isConnected) return;

    const unsubscribe = wsService.subscribe(
      "portfolioUpdate",
      (data: PortfolioUpdate) => {
        setPortfolioData(data);
      }
    );

    // Request initial portfolio data
    wsService.requestPortfolioUpdate();

    return unsubscribe;
  }, [wsService, isConnected]);

  return { portfolioData, isConnected };
}

// React hook for AI insights
export function useAIInsights() {
  const [insights, setInsights] = useState<AIInsight[]>([]);
  const { wsService, isConnected } = useWebSocket(
    process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:8080"
  );

  useEffect(() => {
    if (!wsService || !isConnected) return;

    const unsubscribe = wsService.subscribe("aiInsight", (data: AIInsight) => {
      setInsights((prev) => [data, ...prev.slice(0, 49)]); // Keep last 50 insights
    });

    return unsubscribe;
  }, [wsService, isConnected]);

  return { insights, isConnected };
}

// React hook for trade alerts
export function useTradeAlerts() {
  const [alerts, setAlerts] = useState<TradeAlert[]>([]);
  const { wsService, isConnected } = useWebSocket(
    process.env.NEXT_PUBLIC_WS_URL || "ws://localhost:8080"
  );

  useEffect(() => {
    if (!wsService || !isConnected) return;

    const unsubscribe = wsService.subscribe(
      "tradeAlert",
      (data: TradeAlert) => {
        setAlerts((prev) => [data, ...prev.slice(0, 19)]); // Keep last 20 alerts
      }
    );

    return unsubscribe;
  }, [wsService, isConnected]);

  return { alerts, isConnected };
}
