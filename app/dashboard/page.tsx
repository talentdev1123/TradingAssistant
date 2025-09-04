"use client";

import { useState } from "react";
import {
  useRealtimeMarketData,
  useRealtimePortfolio,
  useRealtimeAIInsights,
  useRealtimeTradeAlerts,
} from "@/lib/market-data";
import { ConnectionStatus } from "@/components/realtime/connection-status";
import { PriceTicker, MarketTicker } from "@/components/realtime/price-ticker";
import { NotificationCenter } from "@/components/realtime/notifications";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  BarChart3,
  PieChart,
  Activity,
  Target,
  Zap,
  Brain,
  AlertCircle,
  CheckCircle,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  Settings,
  Eye,
  EyeOff,
  Star,
  Calendar,
  Clock,
  Globe,
  Shield,
  Wallet,
  Bot,
  LineChart,
  Users,
  Award,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export default function Dashboard() {
  const [showBalance, setShowBalance] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  // Real-time data hooks
  const symbols = ["BTC", "ETH", "AAPL", "TSLA", "NVDA", "GOOGL"];
  const { marketData: liveMarketData, isConnected: marketConnected } =
    useRealtimeMarketData(symbols);
  const { portfolioData, isConnected: portfolioConnected } =
    useRealtimePortfolio();
  const { insights, isConnected: insightsConnected } = useRealtimeAIInsights();
  const { alerts, isConnected: alertsConnected } = useRealtimeTradeAlerts();

  // Fallback data for when real-time data is not available
  const fallbackPortfolioData = {
    totalValue: 125430.5,
    dayChange: 2340.25,
    dayChangePercent: 1.89,
    totalGain: 15430.5,
    totalGainPercent: 14.02,
  };

  const currentPortfolioData = portfolioData || fallbackPortfolioData;
  const isConnected = marketConnected && portfolioConnected;

  const topHoldings = [
    {
      symbol: "BTC",
      name: "Bitcoin",
      value: 45000,
      change: 2.34,
      changePercent: 5.2,
      color: "bg-orange-500",
    },
    {
      symbol: "ETH",
      name: "Ethereum",
      value: 32000,
      change: -1.2,
      changePercent: -3.7,
      color: "bg-blue-500",
    },
    {
      symbol: "AAPL",
      name: "Apple Inc.",
      value: 28000,
      change: 0.8,
      changePercent: 2.9,
      color: "bg-gray-500",
    },
    {
      symbol: "TSLA",
      name: "Tesla Inc.",
      value: 15000,
      change: -0.5,
      changePercent: -3.3,
      color: "bg-red-500",
    },
    {
      symbol: "NVDA",
      name: "NVIDIA Corp.",
      value: 5430.5,
      change: 3.2,
      changePercent: 6.1,
      color: "bg-green-500",
    },
  ];

  // Use real-time AI insights or fallback data
  const fallbackAIInsights = [
    {
      type: "buy",
      symbol: "NVDA",
      confidence: 94,
      reason: "Strong earnings beat and AI chip demand surge",
      impact: "high",
    },
    {
      type: "sell",
      symbol: "TSLA",
      confidence: 87,
      reason: "Overvalued based on current market conditions",
      impact: "medium",
    },
    {
      type: "hold",
      symbol: "BTC",
      confidence: 92,
      reason: "Consolidation phase, wait for breakout",
      impact: "low",
    },
  ];

  const aiInsights =
    insights.length > 0
      ? insights.slice(0, 3).map((insight) => ({
          type:
            insight.type === "prediction"
              ? "buy"
              : insight.type === "risk"
              ? "sell"
              : "hold",
          symbol: "AI",
          confidence: insight.confidence,
          reason: insight.message,
          impact:
            insight.priority === "high"
              ? "high"
              : insight.priority === "medium"
              ? "medium"
              : "low",
        }))
      : fallbackAIInsights;

  const marketIndicators = [
    { symbol: "S&P 500", price: 4567.89, change: 12.34, changePercent: 0.27 },
    { symbol: "NASDAQ", price: 14234.56, change: -45.67, changePercent: -0.32 },
    { symbol: "DOW", price: 34567.89, change: 89.12, changePercent: 0.26 },
    { symbol: "VIX", price: 18.45, change: -1.23, changePercent: -6.25 },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <main className="flex-1">
        {/* Dashboard Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">Trading Dashboard</h1>
                <p className="text-slate-300">
                  Welcome back! Here's your portfolio overview and AI insights.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <ConnectionStatus
                  isConnected={isConnected}
                  lastUpdate={portfolioData?.timestamp}
                />
                <NotificationCenter
                  insights={insights}
                  alerts={alerts}
                  onDismissInsight={(id) => console.log("Dismiss insight:", id)}
                  onDismissAlert={(id) => console.log("Dismiss alert:", id)}
                />
                <Button
                  variant="outline"
                  size="sm"
                  className="border-slate-600 text-slate-300 hover:bg-slate-800"
                  onClick={() => setShowBalance(!showBalance)}
                >
                  {showBalance ? (
                    <Eye className="h-4 w-4 mr-2" />
                  ) : (
                    <EyeOff className="h-4 w-4 mr-2" />
                  )}
                  {showBalance ? "Hide" : "Show"} Balance
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-slate-600 text-slate-300 hover:bg-slate-800"
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Settings
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Real-time Market Ticker */}
          <div className="mb-8">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-slate-700">
                    Live Market Data
                  </h3>
                  <ConnectionStatus isConnected={marketConnected} />
                </div>
                <MarketTicker
                  symbols={symbols}
                  marketData={liveMarketData}
                  className="py-2"
                />
              </CardContent>
            </Card>
          </div>

          {/* Portfolio Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100 text-sm font-medium">
                      Total Portfolio Value
                    </p>
                    <p className="text-2xl font-bold">
                      {showBalance
                        ? `$${currentPortfolioData.totalValue.toLocaleString()}`
                        : "••••••"}
                    </p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      <span className="text-sm">
                        +{currentPortfolioData.dayChangePercent}% today
                      </span>
                    </div>
                  </div>
                  <DollarSign className="h-8 w-8 text-green-200" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm font-medium">
                      Today's P&L
                    </p>
                    <p className="text-2xl font-bold">
                      {showBalance
                        ? `+$${currentPortfolioData.dayChange.toLocaleString()}`
                        : "••••••"}
                    </p>
                    <div className="flex items-center mt-2">
                      <ArrowUpRight className="h-4 w-4 mr-1" />
                      <span className="text-sm">
                        +{currentPortfolioData.dayChangePercent}%
                      </span>
                    </div>
                  </div>
                  <TrendingUp className="h-8 w-8 text-blue-200" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm font-medium">
                      Total Gain
                    </p>
                    <p className="text-2xl font-bold">
                      {showBalance
                        ? `+$${currentPortfolioData.totalGain.toLocaleString()}`
                        : "••••••"}
                    </p>
                    <div className="flex items-center mt-2">
                      <Star className="h-4 w-4 mr-1" />
                      <span className="text-sm">
                        +{currentPortfolioData.totalGainPercent}% all time
                      </span>
                    </div>
                  </div>
                  <Award className="h-8 w-8 text-purple-200" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-100 text-sm font-medium">
                      AI Accuracy
                    </p>
                    <p className="text-2xl font-bold">94.2%</p>
                    <div className="flex items-center mt-2">
                      <Brain className="h-4 w-4 mr-1" />
                      <span className="text-sm">Last 30 days</span>
                    </div>
                  </div>
                  <Target className="h-8 w-8 text-orange-200" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Charts and Holdings */}
            <div className="lg:col-span-2 space-y-6">
              {/* Portfolio Chart */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <LineChart className="h-5 w-5 mr-2 text-blue-500" />
                    Portfolio Performance
                  </CardTitle>
                  <CardDescription>
                    Your portfolio value over the last 30 days
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <BarChart3 className="h-16 w-16 text-blue-300 mx-auto mb-4" />
                      <p className="text-slate-500">
                        Interactive chart will be implemented here
                      </p>
                      <p className="text-sm text-slate-400">
                        Real-time data integration
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Top Holdings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <PieChart className="h-5 w-5 mr-2 text-green-500" />
                    Top Holdings
                  </CardTitle>
                  <CardDescription>
                    Your largest positions by value
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topHoldings.map((holding, index) => (
                      <div
                        key={holding.symbol}
                        className="flex items-center justify-between p-4 bg-slate-50 rounded-lg"
                      >
                        <div className="flex items-center space-x-4">
                          <div
                            className={`w-10 h-10 ${holding.color} rounded-full flex items-center justify-center text-white font-bold`}
                          >
                            {holding.symbol}
                          </div>
                          <div>
                            <p className="font-semibold">{holding.name}</p>
                            <p className="text-sm text-slate-500">
                              {holding.symbol}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">
                            {showBalance
                              ? `$${holding.value.toLocaleString()}`
                              : "••••••"}
                          </p>
                          <div
                            className={`flex items-center text-sm ${
                              holding.change >= 0
                                ? "text-green-600"
                                : "text-red-600"
                            }`}
                          >
                            {holding.change >= 0 ? (
                              <ArrowUpRight className="h-4 w-4 mr-1" />
                            ) : (
                              <ArrowDownRight className="h-4 w-4 mr-1" />
                            )}
                            {holding.changePercent}%
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - AI Insights and Market Data */}
            <div className="space-y-6">
              {/* AI Insights */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Brain className="h-5 w-5 mr-2 text-purple-500" />
                    AI Insights
                  </CardTitle>
                  <CardDescription>
                    Smart recommendations from our AI
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {aiInsights.map((insight, index) => (
                      <div
                        key={index}
                        className={`p-4 rounded-lg border-l-4 ${
                          insight.type === "buy"
                            ? "bg-green-50 border-green-500"
                            : insight.type === "sell"
                            ? "bg-red-50 border-red-500"
                            : "bg-yellow-50 border-yellow-500"
                        }`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex items-center">
                            <Badge
                              variant={
                                insight.type === "buy"
                                  ? "default"
                                  : insight.type === "sell"
                                  ? "destructive"
                                  : "secondary"
                              }
                            >
                              {insight.type.toUpperCase()}
                            </Badge>
                            <span className="ml-2 font-semibold">
                              {insight.symbol}
                            </span>
                          </div>
                          <span className="text-sm text-slate-500">
                            {insight.confidence}%
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 mb-2">
                          {insight.reason}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-slate-500 capitalize">
                            {insight.impact} impact
                          </span>
                          <Button size="sm" variant="outline">
                            View Details
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Market Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Globe className="h-5 w-5 mr-2 text-blue-500" />
                    Market Overview
                  </CardTitle>
                  <CardDescription>Key market indicators</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {marketIndicators.map((market, index) => (
                      <div
                        key={market.symbol}
                        className="flex items-center justify-between py-2"
                      >
                        <span className="font-medium">{market.symbol}</span>
                        <div className="text-right">
                          <p className="font-semibold">{market.price}</p>
                          <div
                            className={`flex items-center text-sm ${
                              market.change >= 0
                                ? "text-green-600"
                                : "text-red-600"
                            }`}
                          >
                            {market.change >= 0 ? (
                              <ArrowUpRight className="h-3 w-3 mr-1" />
                            ) : (
                              <ArrowDownRight className="h-3 w-3 mr-1" />
                            )}
                            {market.changePercent}%
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Zap className="h-5 w-5 mr-2 text-yellow-500" />
                    Quick Actions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Button className="w-full justify-start" variant="outline">
                      <Bot className="h-4 w-4 mr-2" />
                      Chat with AI Assistant
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      View Analytics
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Wallet className="h-4 w-4 mr-2" />
                      Manage Portfolio
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Settings className="h-4 w-4 mr-2" />
                      Trading Settings
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
