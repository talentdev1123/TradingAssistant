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

export default function Portfolio() {
  const [showBalance, setShowBalance] = useState(true);
  const [selectedTimeframe, setSelectedTimeframe] = useState("1M");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("value");

  // Mock data - in real app, this would come from API
  const portfolioData = {
    totalValue: 125430.5,
    dayChange: 2340.25,
    dayChangePercent: 1.89,
    totalGain: 15430.5,
    totalGainPercent: 14.02,
    totalInvested: 110000,
    cashBalance: 12500,
  };

  const holdings = [
    {
      id: 1,
      symbol: "BTC",
      name: "Bitcoin",
      shares: 0.5,
      avgPrice: 42000,
      currentPrice: 45000,
      value: 22500,
      change: 3000,
      changePercent: 15.38,
      allocation: 17.9,
      color: "bg-orange-500",
      category: "Crypto",
    },
    {
      id: 2,
      symbol: "ETH",
      name: "Ethereum",
      shares: 2.5,
      avgPrice: 2800,
      currentPrice: 3200,
      value: 8000,
      change: 1000,
      changePercent: 14.29,
      allocation: 6.4,
      color: "bg-blue-500",
      category: "Crypto",
    },
    {
      id: 3,
      symbol: "AAPL",
      name: "Apple Inc.",
      shares: 150,
      avgPrice: 180,
      currentPrice: 190,
      value: 28500,
      change: 1500,
      changePercent: 5.56,
      allocation: 22.7,
      color: "bg-gray-500",
      category: "Stocks",
    },
    {
      id: 4,
      symbol: "TSLA",
      name: "Tesla Inc.",
      shares: 50,
      avgPrice: 250,
      currentPrice: 240,
      value: 12000,
      change: -500,
      changePercent: -4.0,
      allocation: 9.6,
      color: "bg-red-500",
      category: "Stocks",
    },
    {
      id: 5,
      symbol: "NVDA",
      name: "NVIDIA Corp.",
      shares: 25,
      avgPrice: 400,
      currentPrice: 450,
      value: 11250,
      change: 1250,
      changePercent: 12.5,
      allocation: 9.0,
      color: "bg-green-500",
      category: "Stocks",
    },
    {
      id: 6,
      symbol: "GOOGL",
      name: "Alphabet Inc.",
      shares: 30,
      avgPrice: 120,
      currentPrice: 125,
      value: 3750,
      change: 150,
      changePercent: 4.17,
      allocation: 3.0,
      color: "bg-purple-500",
      category: "Stocks",
    },
  ];

  const allocationData = [
    {
      category: "Stocks",
      value: 55500,
      percentage: 44.3,
      color: "bg-blue-500",
    },
    {
      category: "Crypto",
      value: 30500,
      percentage: 24.3,
      color: "bg-orange-500",
    },
    {
      category: "Bonds",
      value: 20000,
      percentage: 16.0,
      color: "bg-green-500",
    },
    {
      category: "ETFs",
      value: 15000,
      percentage: 12.0,
      color: "bg-purple-500",
    },
    { category: "Cash", value: 4430.5, percentage: 3.5, color: "bg-gray-500" },
  ];

  const recentTransactions = [
    {
      id: 1,
      type: "buy",
      symbol: "NVDA",
      shares: 10,
      price: 450,
      total: 4500,
      date: "2024-01-15",
      status: "completed",
    },
    {
      id: 2,
      type: "sell",
      symbol: "TSLA",
      shares: 5,
      price: 240,
      total: 1200,
      date: "2024-01-14",
      status: "completed",
    },
    {
      id: 3,
      type: "buy",
      symbol: "BTC",
      shares: 0.1,
      price: 45000,
      total: 4500,
      date: "2024-01-13",
      status: "pending",
    },
  ];

  const filteredHoldings = holdings.filter(
    (holding) =>
      holding.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      holding.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <main className="flex-1">
        {/* Portfolio Header */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white py-8">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-3xl font-bold mb-2">Portfolio</h1>
                <p className="text-slate-300">
                  Manage your investments and track performance
                </p>
              </div>
              <div className="flex items-center gap-3">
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
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Refresh
                </Button>
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Position
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          {/* Portfolio Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-green-100 text-sm font-medium">
                      Total Value
                    </p>
                    <p className="text-2xl font-bold">
                      {showBalance
                        ? `$${portfolioData.totalValue.toLocaleString()}`
                        : "••••••"}
                    </p>
                    <div className="flex items-center mt-2">
                      <TrendingUp className="h-4 w-4 mr-1" />
                      <span className="text-sm">
                        +{portfolioData.dayChangePercent}% today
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
                      Total Gain
                    </p>
                    <p className="text-2xl font-bold">
                      {showBalance
                        ? `+$${portfolioData.totalGain.toLocaleString()}`
                        : "••••••"}
                    </p>
                    <div className="flex items-center mt-2">
                      <ArrowUpRight className="h-4 w-4 mr-1" />
                      <span className="text-sm">
                        +{portfolioData.totalGainPercent}%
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
                      Total Invested
                    </p>
                    <p className="text-2xl font-bold">
                      {showBalance
                        ? `$${portfolioData.totalInvested.toLocaleString()}`
                        : "••••••"}
                    </p>
                    <div className="flex items-center mt-2">
                      <Wallet className="h-4 w-4 mr-1" />
                      <span className="text-sm">Principal amount</span>
                    </div>
                  </div>
                  <Wallet className="h-8 w-8 text-purple-200" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-orange-100 text-sm font-medium">
                      Cash Balance
                    </p>
                    <p className="text-2xl font-bold">
                      {showBalance
                        ? `$${portfolioData.cashBalance.toLocaleString()}`
                        : "••••••"}
                    </p>
                    <div className="flex items-center mt-2">
                      <Shield className="h-4 w-4 mr-1" />
                      <span className="text-sm">Available to invest</span>
                    </div>
                  </div>
                  <Shield className="h-8 w-8 text-orange-200" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Holdings and Allocation */}
            <div className="lg:col-span-2 space-y-6">
              {/* Holdings Table */}
              <Card>
                <CardHeader>
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <CardTitle className="flex items-center">
                        <PieChart className="h-5 w-5 mr-2 text-green-500" />
                        Holdings
                      </CardTitle>
                      <CardDescription>
                        Your current positions and performance
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 h-4 w-4" />
                        <Input
                          placeholder="Search holdings..."
                          value={searchTerm}
                          onChange={(e) => setSearchTerm(e.target.value)}
                          className="pl-10 w-64"
                        />
                      </div>
                      <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="w-32">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="value">Value</SelectItem>
                          <SelectItem value="change">Change</SelectItem>
                          <SelectItem value="allocation">Allocation</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Asset</TableHead>
                          <TableHead>Shares</TableHead>
                          <TableHead>Avg Price</TableHead>
                          <TableHead>Current Price</TableHead>
                          <TableHead>Value</TableHead>
                          <TableHead>Change</TableHead>
                          <TableHead>Allocation</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredHoldings.map((holding) => (
                          <TableRow key={holding.id}>
                            <TableCell>
                              <div className="flex items-center space-x-3">
                                <div
                                  className={`w-8 h-8 ${holding.color} rounded-full flex items-center justify-center text-white font-bold text-sm`}
                                >
                                  {holding.symbol}
                                </div>
                                <div>
                                  <p className="font-semibold">
                                    {holding.name}
                                  </p>
                                  <p className="text-sm text-slate-500">
                                    {holding.symbol} • {holding.category}
                                  </p>
                                </div>
                              </div>
                            </TableCell>
                            <TableCell className="font-mono">
                              {holding.shares}
                            </TableCell>
                            <TableCell className="font-mono">
                              ${holding.avgPrice.toLocaleString()}
                            </TableCell>
                            <TableCell className="font-mono">
                              ${holding.currentPrice.toLocaleString()}
                            </TableCell>
                            <TableCell className="font-mono font-semibold">
                              {showBalance
                                ? `$${holding.value.toLocaleString()}`
                                : "••••••"}
                            </TableCell>
                            <TableCell>
                              <div
                                className={`flex items-center ${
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
                                <span className="font-semibold">
                                  {holding.changePercent}%
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center">
                                <div className="w-16 bg-slate-200 rounded-full h-2 mr-2">
                                  <div
                                    className="bg-blue-500 h-2 rounded-full"
                                    style={{ width: `${holding.allocation}%` }}
                                  ></div>
                                </div>
                                <span className="text-sm">
                                  {holding.allocation}%
                                </span>
                              </div>
                            </TableCell>
                            <TableCell>
                              <div className="flex items-center space-x-1">
                                <Button size="sm" variant="outline">
                                  <Edit className="h-3 w-3" />
                                </Button>
                                <Button size="sm" variant="outline">
                                  <Trash2 className="h-3 w-3" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>

              {/* Asset Allocation */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <PieChart className="h-5 w-5 mr-2 text-purple-500" />
                    Asset Allocation
                  </CardTitle>
                  <CardDescription>
                    Portfolio distribution by asset class
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {allocationData.map((item, index) => (
                      <div key={item.category} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <div
                              className={`w-4 h-4 ${item.color} rounded mr-3`}
                            ></div>
                            <span className="font-medium">{item.category}</span>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">
                              {showBalance
                                ? `$${item.value.toLocaleString()}`
                                : "••••••"}
                            </p>
                            <p className="text-sm text-slate-500">
                              {item.percentage}%
                            </p>
                          </div>
                        </div>
                        <Progress value={item.percentage} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right Column - Recent Transactions and Quick Actions */}
            <div className="space-y-6">
              {/* Recent Transactions */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Activity className="h-5 w-5 mr-2 text-blue-500" />
                    Recent Transactions
                  </CardTitle>
                  <CardDescription>
                    Your latest trading activity
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentTransactions.map((transaction) => (
                      <div
                        key={transaction.id}
                        className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                      >
                        <div className="flex items-center space-x-3">
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center ${
                              transaction.type === "buy"
                                ? "bg-green-100 text-green-600"
                                : "bg-red-100 text-red-600"
                            }`}
                          >
                            {transaction.type === "buy" ? (
                              <Plus className="h-4 w-4" />
                            ) : (
                              <Minus className="h-4 w-4" />
                            )}
                          </div>
                          <div>
                            <p className="font-semibold">
                              {transaction.type.toUpperCase()}{" "}
                              {transaction.symbol}
                            </p>
                            <p className="text-sm text-slate-500">
                              {transaction.shares} shares @ ${transaction.price}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">
                            ${transaction.total.toLocaleString()}
                          </p>
                          <div className="flex items-center">
                            {transaction.status === "completed" ? (
                              <CheckCircle className="h-4 w-4 text-green-500 mr-1" />
                            ) : (
                              <Clock className="h-4 w-4 text-yellow-500 mr-1" />
                            )}
                            <span className="text-sm text-slate-500 capitalize">
                              {transaction.status}
                            </span>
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
                      <Plus className="h-4 w-4 mr-2" />
                      Buy Assets
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Minus className="h-4 w-4 mr-2" />
                      Sell Assets
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export Portfolio
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Upload className="h-4 w-4 mr-2" />
                      Import Transactions
                    </Button>
                    <Button className="w-full justify-start" variant="outline">
                      <Settings className="h-4 w-4 mr-2" />
                      Portfolio Settings
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Portfolio Performance */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <LineChart className="h-5 w-5 mr-2 text-green-500" />
                    Performance
                  </CardTitle>
                  <CardDescription>
                    Portfolio performance over time
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-500">1 Day</span>
                      <span className="font-semibold text-green-600">
                        +1.89%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-500">1 Week</span>
                      <span className="font-semibold text-green-600">
                        +5.23%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-500">1 Month</span>
                      <span className="font-semibold text-green-600">
                        +12.45%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-500">3 Months</span>
                      <span className="font-semibold text-green-600">
                        +18.67%
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-slate-500">1 Year</span>
                      <span className="font-semibold text-green-600">
                        +24.12%
                      </span>
                    </div>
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
