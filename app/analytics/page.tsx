"use client";

import { useState } from "react";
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
  Plus,
  Minus,
  Edit,
  Trash2,
  Filter,
  Search,
  Download,
  Upload,
  TrendingUp as TrendingUpIcon,
  TrendingDown as TrendingDownIcon,
  ChevronDown,
  ChevronUp,
  Info,
  AlertTriangle,
  CheckCircle,
  XCircle,
  Maximize2,
  Minimize2,
  RotateCcw,
  Play,
  Pause,
  Square,
  Triangle,
  Circle,
  Square as SquareIcon,
  Triangle as TriangleIcon,
  Circle as CircleIcon,
  BarChart,
  Volume,
  Layers,
  Grid3X3,
  Layout,
  Monitor,
  Smartphone,
  Tablet,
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
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Analytics() {
  const [selectedTimeframe, setSelectedTimeframe] = useState("1M");
  const [selectedChart, setSelectedChart] = useState("line");
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Mock data - in real app, this would come from API
  const performanceMetrics = {
    totalReturn: 24.12,
    annualizedReturn: 18.45,
    sharpeRatio: 1.67,
    maxDrawdown: -8.23,
    volatility: 12.34,
    winRate: 68.5,
    profitFactor: 2.34,
    avgTradeReturn: 1.23,
  };

  const riskMetrics = {
    beta: 1.12,
    alpha: 2.45,
    rSquared: 0.89,
    trackingError: 3.45,
    informationRatio: 0.71,
    calmarRatio: 2.93,
    sortinoRatio: 2.15,
    var95: -2.34,
  };

  const sectorPerformance = [
    {
      sector: "Technology",
      return: 18.45,
      allocation: 35.2,
      color: "bg-blue-500",
    },
    {
      sector: "Healthcare",
      return: 12.34,
      allocation: 22.1,
      color: "bg-green-500",
    },
    {
      sector: "Financials",
      return: 8.76,
      allocation: 18.7,
      color: "bg-yellow-500",
    },
    {
      sector: "Consumer",
      return: 6.23,
      allocation: 15.3,
      color: "bg-purple-500",
    },
    { sector: "Energy", return: -2.45, allocation: 8.7, color: "bg-red-500" },
  ];

  const topPerformers = [
    {
      symbol: "NVDA",
      name: "NVIDIA Corp.",
      return: 45.67,
      volume: 1250000,
      change: 12.34,
    },
    {
      symbol: "AAPL",
      name: "Apple Inc.",
      return: 23.45,
      volume: 890000,
      change: 5.67,
    },
    {
      symbol: "MSFT",
      name: "Microsoft Corp.",
      return: 19.23,
      volume: 750000,
      change: 3.45,
    },
    {
      symbol: "GOOGL",
      name: "Alphabet Inc.",
      return: 15.67,
      volume: 650000,
      change: 2.89,
    },
    {
      symbol: "TSLA",
      name: "Tesla Inc.",
      return: 12.34,
      volume: 580000,
      change: 1.23,
    },
  ];

  const marketIndicators = [
    { name: "S&P 500", value: 4567.89, change: 12.34, changePercent: 0.27 },
    { name: "NASDAQ", value: 14234.56, change: -45.67, changePercent: -0.32 },
    { name: "DOW", value: 34567.89, change: 89.12, changePercent: 0.26 },
    { name: "VIX", value: 18.45, change: -1.23, changePercent: -6.25 },
    { name: "Gold", value: 2045.67, change: 15.23, changePercent: 0.75 },
    { name: "Oil", value: 78.45, change: -1.23, changePercent: -1.54 },
  ];

  const aiInsights = [
    {
      type: "prediction",
      title: "Market Direction",
      confidence: 87,
      prediction: "Bullish",
      timeframe: "Next 30 days",
      reasoning: "Strong earnings season and positive economic indicators",
    },
    {
      type: "risk",
      title: "Portfolio Risk",
      confidence: 92,
      prediction: "Moderate",
      timeframe: "Current",
      reasoning: "Well-diversified portfolio with balanced risk exposure",
    },
    {
      type: "opportunity",
      title: "Sector Rotation",
      confidence: 78,
      prediction: "Technology",
      timeframe: "Next 90 days",
      reasoning: "AI and cloud computing trends driving growth",
    },
  ];

  const tradingActivity = [
    { date: "2024-01-15", trades: 12, volume: 45000, pnl: 2340.5 },
    { date: "2024-01-14", trades: 8, volume: 32000, pnl: -1200.25 },
    { date: "2024-01-13", trades: 15, volume: 58000, pnl: 3450.75 },
    { date: "2024-01-12", trades: 6, volume: 25000, pnl: 890.3 },
    { date: "2024-01-11", trades: 10, volume: 38000, pnl: 1567.8 },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <main className="flex-1">
        {/* Analytics Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">Analytics</h1>
                <p className="text-slate-300">
                  Advanced insights and performance metrics
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Select
                  value={selectedTimeframe}
                  onValueChange={setSelectedTimeframe}
                >
                  <SelectTrigger className="w-32 bg-slate-800 border-slate-600 text-slate-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1D">1 Day</SelectItem>
                    <SelectItem value="1W">1 Week</SelectItem>
                    <SelectItem value="1M">1 Month</SelectItem>
                    <SelectItem value="3M">3 Months</SelectItem>
                    <SelectItem value="1Y">1 Year</SelectItem>
                    <SelectItem value="ALL">All Time</SelectItem>
                  </SelectContent>
                </Select>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-slate-600 text-slate-300 hover:bg-slate-800"
                >
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-slate-600 text-slate-300 hover:bg-slate-800"
                  onClick={() => setIsFullscreen(!isFullscreen)}
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-4 w-4 mr-2" />
                  ) : (
                    <Maximize2 className="h-4 w-4 mr-2" />
                  )}
                  {isFullscreen ? "Exit" : "Fullscreen"}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Performance Metrics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100 text-sm font-medium">
                      Total Return
                    </p>
                    <p className="text-2xl font-bold">
                      +{performanceMetrics.totalReturn}%
                    </p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      <span className="text-sm">YTD Performance</span>
                    </div>
                  </div>
                  <BarChart3 className="h-8 w-8 text-green-200" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm font-medium">
                      Sharpe Ratio
                    </p>
                    <p className="text-2xl font-bold">
                      {performanceMetrics.sharpeRatio}
                    </p>
                    <div className="flex items-center mt-2">
                      <Target className="h-4 w-4 mr-1" />
                      <span className="text-sm">Risk-Adjusted Return</span>
                    </div>
                  </div>
                  <Target className="h-8 w-8 text-blue-200" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-purple-100 text-sm font-medium">
                      Win Rate
                    </p>
                    <p className="text-2xl font-bold">
                      {performanceMetrics.winRate}%
                    </p>
                    <div className="flex items-center mt-2">
                      <Award className="h-4 w-4 mr-1" />
                      <span className="text-sm">Successful Trades</span>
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
                      Max Drawdown
                    </p>
                    <p className="text-2xl font-bold">
                      {performanceMetrics.maxDrawdown}%
                    </p>
                    <div className="flex items-center mt-2">
                      <TrendingDown className="h-4 w-4 mr-1" />
                      <span className="text-sm">Peak to Trough</span>
                    </div>
                  </div>
                  <TrendingDown className="h-8 w-8 text-orange-200" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="overview" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
              <TabsTrigger value="risk">Risk Analysis</TabsTrigger>
              <TabsTrigger value="ai">AI Insights</TabsTrigger>
            </TabsList>

            {/* Overview Tab */}
            <TabsContent value="overview" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Portfolio Chart */}
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle className="flex items-center">
                          <LineChart className="h-5 w-5 mr-2 text-blue-500" />
                          Portfolio Performance
                        </CardTitle>
                        <CardDescription>
                          Your portfolio value over the selected timeframe
                        </CardDescription>
                      </div>
                      <div className="flex items-center gap-2">
                        <Select
                          value={selectedChart}
                          onValueChange={setSelectedChart}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="line">Line Chart</SelectItem>
                            <SelectItem value="candlestick">
                              Candlestick
                            </SelectItem>
                            <SelectItem value="area">Area Chart</SelectItem>
                            <SelectItem value="bar">Bar Chart</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="h-80 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <BarChart3 className="h-16 w-16 text-blue-300 mx-auto mb-4" />
                        <p className="text-slate-500">
                          Interactive chart will be implemented here
                        </p>
                        <p className="text-sm text-slate-400">
                          Real-time data integration with {selectedChart} view
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Sector Performance */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <PieChart className="h-5 w-5 mr-2 text-green-500" />
                      Sector Performance
                    </CardTitle>
                    <CardDescription>
                      Returns by sector allocation
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {sectorPerformance.map((sector, index) => (
                        <div key={sector.sector} className="space-y-2">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <div
                                className={`w-4 h-4 ${sector.color} rounded mr-3`}
                              ></div>
                              <span className="font-medium">
                                {sector.sector}
                              </span>
                            </div>
                            <div className="text-right">
                              <p
                                className={`font-semibold ${
                                  sector.return >= 0
                                    ? "text-green-600"
                                    : "text-red-600"
                                }`}
                              >
                                {sector.return >= 0 ? "+" : ""}
                                {sector.return}%
                              </p>
                              <p className="text-sm text-slate-500">
                                {sector.allocation}%
                              </p>
                            </div>
                          </div>
                          <Progress value={sector.allocation} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Top Performers */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Star className="h-5 w-5 mr-2 text-yellow-500" />
                      Top Performers
                    </CardTitle>
                    <CardDescription>
                      Best performing assets this period
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {topPerformers.map((performer, index) => (
                        <div
                          key={performer.symbol}
                          className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                        >
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                              {performer.symbol}
                            </div>
                            <div>
                              <p className="font-semibold">{performer.name}</p>
                              <p className="text-sm text-slate-500">
                                Vol: {performer.volume.toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-green-600">
                              +{performer.return}%
                            </p>
                            <p className="text-sm text-slate-500">
                              +{performer.change}%
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Performance Tab */}
            <TabsContent value="performance" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Performance Metrics Table */}
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <BarChart3 className="h-5 w-5 mr-2 text-blue-500" />
                      Performance Metrics
                    </CardTitle>
                    <CardDescription>
                      Detailed performance analysis
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium">Total Return</span>
                          <span className="font-semibold text-green-600">
                            +{performanceMetrics.totalReturn}%
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium">Annualized Return</span>
                          <span className="font-semibold text-green-600">
                            +{performanceMetrics.annualizedReturn}%
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium">Sharpe Ratio</span>
                          <span className="font-semibold">
                            {performanceMetrics.sharpeRatio}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium">Max Drawdown</span>
                          <span className="font-semibold text-red-600">
                            {performanceMetrics.maxDrawdown}%
                          </span>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium">Volatility</span>
                          <span className="font-semibold">
                            {performanceMetrics.volatility}%
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium">Win Rate</span>
                          <span className="font-semibold text-green-600">
                            {performanceMetrics.winRate}%
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium">Profit Factor</span>
                          <span className="font-semibold">
                            {performanceMetrics.profitFactor}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium">Avg Trade Return</span>
                          <span className="font-semibold text-green-600">
                            +{performanceMetrics.avgTradeReturn}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Trading Activity */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Activity className="h-5 w-5 mr-2 text-purple-500" />
                      Trading Activity
                    </CardTitle>
                    <CardDescription>
                      Recent trading performance
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {tradingActivity.map((day, index) => (
                        <div
                          key={day.date}
                          className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                        >
                          <div>
                            <p className="font-semibold">{day.date}</p>
                            <p className="text-sm text-slate-500">
                              {day.trades} trades • Vol: $
                              {day.volume.toLocaleString()}
                            </p>
                          </div>
                          <div className="text-right">
                            <p
                              className={`font-semibold ${
                                day.pnl >= 0 ? "text-green-600" : "text-red-600"
                              }`}
                            >
                              {day.pnl >= 0 ? "+" : ""}$
                              {day.pnl.toLocaleString()}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Market Indicators */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Globe className="h-5 w-5 mr-2 text-blue-500" />
                      Market Indicators
                    </CardTitle>
                    <CardDescription>Key market metrics</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {marketIndicators.map((indicator, index) => (
                        <div
                          key={indicator.name}
                          className="flex items-center justify-between py-2"
                        >
                          <span className="font-medium">{indicator.name}</span>
                          <div className="text-right">
                            <p className="font-semibold">{indicator.value}</p>
                            <div
                              className={`flex items-center text-sm ${
                                indicator.change >= 0
                                  ? "text-green-600"
                                  : "text-red-600"
                              }`}
                            >
                              {indicator.change >= 0 ? (
                                <ArrowUpRight className="h-3 w-3 mr-1" />
                              ) : (
                                <ArrowDownRight className="h-3 w-3 mr-1" />
                              )}
                              {indicator.changePercent}%
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Risk Analysis Tab */}
            <TabsContent value="risk" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Risk Metrics */}
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Shield className="h-5 w-5 mr-2 text-red-500" />
                      Risk Analysis
                    </CardTitle>
                    <CardDescription>
                      Comprehensive risk assessment
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium">Beta</span>
                          <span className="font-semibold">
                            {riskMetrics.beta}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium">Alpha</span>
                          <span className="font-semibold text-green-600">
                            +{riskMetrics.alpha}%
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium">R-Squared</span>
                          <span className="font-semibold">
                            {riskMetrics.rSquared}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium">Tracking Error</span>
                          <span className="font-semibold">
                            {riskMetrics.trackingError}%
                          </span>
                        </div>
                      </div>
                      <div className="space-y-4">
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium">Information Ratio</span>
                          <span className="font-semibold">
                            {riskMetrics.informationRatio}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium">Calmar Ratio</span>
                          <span className="font-semibold">
                            {riskMetrics.calmarRatio}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium">Sortino Ratio</span>
                          <span className="font-semibold">
                            {riskMetrics.sortinoRatio}
                          </span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                          <span className="font-medium">VaR (95%)</span>
                          <span className="font-semibold text-red-600">
                            {riskMetrics.var95}%
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Risk Chart Placeholder */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <BarChart className="h-5 w-5 mr-2 text-orange-500" />
                      Risk Distribution
                    </CardTitle>
                    <CardDescription>Portfolio risk breakdown</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 bg-gradient-to-br from-orange-50 to-red-50 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <BarChart className="h-16 w-16 text-orange-300 mx-auto mb-4" />
                        <p className="text-slate-500">Risk analysis chart</p>
                        <p className="text-sm text-slate-400">
                          VaR, CVaR, and stress testing
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Correlation Matrix */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Grid3X3 className="h-5 w-5 mr-2 text-purple-500" />
                      Correlation Matrix
                    </CardTitle>
                    <CardDescription>
                      Asset correlation analysis
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <Grid3X3 className="h-16 w-16 text-purple-300 mx-auto mb-4" />
                        <p className="text-slate-500">Correlation matrix</p>
                        <p className="text-sm text-slate-400">
                          Asset correlation heatmap
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* AI Insights Tab */}
            <TabsContent value="ai" className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* AI Predictions */}
                <Card className="lg:col-span-2">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Brain className="h-5 w-5 mr-2 text-purple-500" />
                      AI Market Insights
                    </CardTitle>
                    <CardDescription>
                      Advanced AI predictions and analysis
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {aiInsights.map((insight, index) => (
                        <div
                          key={index}
                          className={`p-4 rounded-lg border-l-4 ${
                            insight.type === "prediction"
                              ? "bg-blue-50 border-blue-500"
                              : insight.type === "risk"
                              ? "bg-red-50 border-red-500"
                              : "bg-green-50 border-green-500"
                          }`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center">
                              <Badge
                                variant={
                                  insight.type === "prediction"
                                    ? "default"
                                    : insight.type === "risk"
                                    ? "destructive"
                                    : "secondary"
                                }
                              >
                                {insight.type.toUpperCase()}
                              </Badge>
                              <span className="ml-2 font-semibold">
                                {insight.title}
                              </span>
                            </div>
                            <span className="text-sm text-slate-500">
                              {insight.confidence}% confidence
                            </span>
                          </div>
                          <p className="text-sm text-slate-600 mb-2">
                            <strong>Prediction:</strong> {insight.prediction} (
                            {insight.timeframe})
                          </p>
                          <p className="text-sm text-slate-600">
                            {insight.reasoning}
                          </p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* AI Model Performance */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Target className="h-5 w-5 mr-2 text-green-500" />
                      AI Model Performance
                    </CardTitle>
                    <CardDescription>
                      Model accuracy and performance
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                        <span className="font-medium">Overall Accuracy</span>
                        <span className="font-semibold text-green-600">
                          94.2%
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                        <span className="font-medium">Prediction Accuracy</span>
                        <span className="font-semibold text-green-600">
                          91.5%
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                        <span className="font-medium">Risk Assessment</span>
                        <span className="font-semibold text-green-600">
                          96.8%
                        </span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                        <span className="font-medium">Market Timing</span>
                        <span className="font-semibold text-green-600">
                          89.3%
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* AI Recommendations */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Zap className="h-5 w-5 mr-2 text-yellow-500" />
                      AI Recommendations
                    </CardTitle>
                    <CardDescription>Actionable AI insights</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <Button
                        className="w-full justify-start"
                        variant="outline"
                      >
                        <Bot className="h-4 w-4 mr-2" />
                        Optimize Portfolio Allocation
                      </Button>
                      <Button
                        className="w-full justify-start"
                        variant="outline"
                      >
                        <Target className="h-4 w-4 mr-2" />
                        Rebalance Risk Exposure
                      </Button>
                      <Button
                        className="w-full justify-start"
                        variant="outline"
                      >
                        <TrendingUp className="h-4 w-4 mr-2" />
                        Identify Growth Opportunities
                      </Button>
                      <Button
                        className="w-full justify-start"
                        variant="outline"
                      >
                        <Shield className="h-4 w-4 mr-2" />
                        Risk Management Review
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
