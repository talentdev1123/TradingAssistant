import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  CheckCircle,
  Users,
  Trophy,
  Star,
  Award,
  Book,
  TrendingUp,
  Brain,
  Shield,
  Zap,
  Target,
  BarChart3,
  DollarSign,
  ArrowUpRight,
  Bot,
  LineChart,
  Activity,
  Globe,
  Lock,
  Sparkles,
} from "lucide-react";
import { Header } from "@/components/layout/header";
import { Character } from "@/components/ui/character";
import { Footer } from "@/components/layout/footer";

const Index = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative w-full overflow-hidden py-12 md:py-20 lg:py-28 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
          {/* Animated background elements */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-slate-500/10"></div>
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgba(156, 146, 172, 0.15) 1px, transparent 0)`,
                backgroundSize: "20px 20px",
              }}
            ></div>
          </div>

          <div className="container px-4 md:px-6 relative z-10">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 xl:gap-16">
              <div className="flex flex-col justify-center space-y-6">
                <div className="space-y-4">
                  <div className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 px-4 py-2 text-sm font-medium text-blue-300 border border-blue-500/30 backdrop-blur-sm">
                    <Sparkles className="h-4 w-4 mr-2" />
                    AI-Powered Trading Platform
                  </div>
                  <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
                    Trade Smarter with
                    <span className="block text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">
                      AI Intelligence
                    </span>
                  </h1>
                  <p className="max-w-[600px] text-xl md:text-2xl text-slate-300 leading-relaxed">
                    Revolutionize your trading with our advanced AI assistant
                    that analyzes markets, predicts trends, and executes trades
                    with precision.
                  </p>
                </div>
                <div className="flex flex-col gap-4 min-[400px]:flex-row">
                  <Link href="/register">
                    <Button
                      size="lg"
                      className="rounded-full text-lg font-bold px-8 py-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white shadow-2xl hover:shadow-blue-500/25 transition-all duration-300"
                    >
                      <Bot className="h-5 w-5 mr-2" />
                      Start Trading Now
                    </Button>
                  </Link>
                  <Link href="/chat">
                    <Button
                      variant="outline"
                      size="lg"
                      className="rounded-full text-lg font-bold px-8 py-6 border-2 border-blue-400/50 text-blue-300 hover:bg-blue-500/10 backdrop-blur-sm"
                    >
                      <LineChart className="h-5 w-5 mr-2" />
                      View Live Demo
                    </Button>
                  </Link>
                </div>
                <div className="flex flex-wrap gap-4 pt-4">
                  <div className="flex items-center rounded-full bg-green-500/10 px-4 py-2 border border-green-500/30 backdrop-blur-sm hover:bg-green-500/20 transition-all duration-300">
                    <TrendingUp className="h-5 w-5 text-green-400 mr-2" />
                    <span className="text-sm font-medium text-green-300">
                      +24.7% Avg Returns
                    </span>
                  </div>
                  <div className="flex items-center rounded-full bg-blue-500/10 px-4 py-2 border border-blue-500/30 backdrop-blur-sm hover:bg-blue-500/20 transition-all duration-300">
                    <Shield className="h-5 w-5 text-blue-400 mr-2" />
                    <span className="text-sm font-medium text-blue-300">
                      Bank-Level Security
                    </span>
                  </div>
                  <div className="flex items-center rounded-full bg-purple-500/10 px-4 py-2 border border-purple-500/30 backdrop-blur-sm hover:bg-purple-500/20 transition-all duration-300">
                    <Zap className="h-5 w-5 text-purple-400 mr-2" />
                    <span className="text-sm font-medium text-purple-300">
                      Real-time Analysis
                    </span>
                  </div>
                </div>
              </div>
              <div className="relative flex items-center justify-center lg:justify-end">
                <div className="relative w-full max-w-[500px]">
                  {/* Trading Dashboard Mockup */}
                  <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-700/50 p-6 shadow-2xl">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex space-x-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      </div>
                      <div className="text-xs text-slate-400">
                        TradeSmartAI Dashboard
                      </div>
                    </div>

                    {/* Chart Area */}
                    <div className="bg-slate-900/50 rounded-lg p-4 mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="text-sm font-medium text-white">
                          BTC/USD
                        </div>
                        <div className="flex items-center text-green-400 text-sm">
                          <ArrowUpRight className="h-4 w-4 mr-1" />
                          +2.34%
                        </div>
                      </div>
                      <div className="h-32 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded flex items-end justify-between p-2">
                        {[40, 60, 45, 80, 70, 90, 85, 95, 88, 92].map(
                          (height, i) => (
                            <div
                              key={i}
                              className="bg-gradient-to-t from-blue-500 to-purple-500 rounded-sm"
                              style={{ height: `${height}%`, width: "8%" }}
                            />
                          )
                        )}
                      </div>
                    </div>

                    {/* AI Insights */}
                    <div className="space-y-2">
                      <div className="flex items-center text-xs text-slate-400">
                        <Brain className="h-3 w-3 mr-2" />
                        AI Analysis
                      </div>
                      <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3">
                        <div className="text-xs text-green-300 font-medium">
                          Strong Buy Signal
                        </div>
                        <div className="text-xs text-slate-400">
                          Confidence: 94%
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floating elements */}
                  <div className="absolute -top-4 -left-4 w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center animate-pulse shadow-lg">
                    <DollarSign className="h-4 w-4 text-white" />
                  </div>
                  <div className="absolute -bottom-4 -right-4 w-8 h-8 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center animate-bounce shadow-lg">
                    <Activity className="h-4 w-4 text-white" />
                  </div>
                  <div className="absolute top-1/2 -right-8 w-6 h-6 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center animate-ping shadow-lg">
                    <Target className="h-3 w-3 text-white" />
                  </div>
                  <div className="absolute -top-8 right-1/4 w-4 h-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
                  <div className="absolute bottom-1/4 -left-8 w-3 h-3 bg-gradient-to-br from-pink-400 to-red-500 rounded-full animate-bounce"></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="w-full py-12 md:py-24 bg-gradient-to-b from-slate-100 to-white">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
              <div className="space-y-4">
                <div className="inline-flex items-center rounded-full bg-gradient-to-r from-blue-500/10 to-purple-500/10 px-4 py-2 text-sm font-medium text-blue-600 border border-blue-200">
                  <Brain className="h-4 w-4 mr-2" />
                  Advanced AI Technology
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-slate-900">
                  Powerful Trading Features
                </h2>
                <p className="max-w-[900px] text-slate-600 md:text-xl/relaxed">
                  Harness the power of artificial intelligence to make smarter
                  trading decisions, reduce risks, and maximize your investment
                  potential.
                </p>
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {/* AI Analysis Feature */}
              <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 hover:border-blue-300">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Brain className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    AI Market Analysis
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Advanced machine learning algorithms analyze market
                    patterns, news sentiment, and technical indicators to
                    provide accurate trading signals.
                  </p>
                </div>
              </div>

              {/* Real-time Trading Feature */}
              <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 hover:border-green-300">
                <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Zap className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    Real-time Execution
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Lightning-fast trade execution with millisecond precision.
                    Never miss an opportunity with our high-frequency trading
                    infrastructure.
                  </p>
                </div>
              </div>

              {/* Risk Management Feature */}
              <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 hover:border-red-300">
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-orange-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-red-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Shield className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    Smart Risk Management
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Automated stop-loss, position sizing, and portfolio
                    diversification strategies to protect your investments and
                    minimize losses.
                  </p>
                </div>
              </div>

              {/* Portfolio Optimization Feature */}
              <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 hover:border-purple-300">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <BarChart3 className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    Portfolio Optimization
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    AI-driven portfolio rebalancing and asset allocation to
                    maximize returns while maintaining your desired risk
                    profile.
                  </p>
                </div>
              </div>

              {/* Market Prediction Feature */}
              <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 hover:border-yellow-300">
                <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-orange-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Target className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    Predictive Analytics
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Forecast market movements with 85%+ accuracy using deep
                    learning models trained on decades of market data and
                    real-time indicators.
                  </p>
                </div>
              </div>

              {/* Security Feature */}
              <div className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 hover:border-indigo-300">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                    <Lock className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4">
                    Enterprise Security
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    Bank-grade encryption, multi-factor authentication, and cold
                    storage solutions to keep your assets and data completely
                    secure.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Statistics Section */}
        <section className="w-full py-12 md:py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
              <div className="space-y-4">
                <div className="inline-flex items-center rounded-full bg-gradient-to-r from-green-500/20 to-blue-500/20 px-4 py-2 text-sm font-medium text-green-300 border border-green-500/30">
                  <Trophy className="h-4 w-4 mr-2" />
                  Proven Performance
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-white">
                  Trusted by Traders Worldwide
                </h2>
                <p className="max-w-[900px] text-slate-300 md:text-xl/relaxed">
                  Our AI trading platform delivers exceptional results with
                  industry-leading performance metrics.
                </p>
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              <div className="text-center group">
                <div className="relative inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <DollarSign className="h-10 w-10 text-white" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">$2.4B+</div>
                <div className="text-slate-300 text-lg">
                  Assets Under Management
                </div>
              </div>

              <div className="text-center group">
                <div className="relative inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="h-10 w-10 text-white" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">+24.7%</div>
                <div className="text-slate-300 text-lg">
                  Average Annual Returns
                </div>
              </div>

              <div className="text-center group">
                <div className="relative inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Users className="h-10 w-10 text-white" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">50K+</div>
                <div className="text-slate-300 text-lg">Active Traders</div>
              </div>

              <div className="text-center group">
                <div className="relative inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Target className="h-10 w-10 text-white" />
                </div>
                <div className="text-4xl font-bold text-white mb-2">94%</div>
                <div className="text-slate-300 text-lg">
                  Prediction Accuracy
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* AI Assistant Preview */}
        <section className="w-full py-12 md:py-24 bg-gradient-to-b from-white to-slate-100">
          <div className="container px-4 md:px-6">
            <div className="mx-auto grid max-w-6xl items-center gap-12 py-12 lg:grid-cols-2 lg:gap-16">
              <div className="flex flex-col justify-center space-y-6">
                <div className="space-y-4">
                  <div className="inline-flex items-center rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 px-4 py-2 text-sm font-medium text-purple-600 border border-purple-200">
                    <Bot className="h-4 w-4 mr-2" />
                    AI Trading Assistant
                  </div>
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-slate-900">
                    Your Personal AI Trading Coach
                  </h2>
                  <p className="max-w-[600px] text-slate-600 md:text-xl/relaxed">
                    Get instant market insights, personalized trading
                    strategies, and real-time recommendations from our advanced
                    AI assistant that learns from your trading patterns.
                  </p>
                  <ul className="mt-6 space-y-4">
                    <li className="flex items-center space-x-3">
                      <div className="rounded-full bg-green-500/20 p-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      </div>
                      <span className="text-lg text-slate-700">
                        Real-time market analysis
                      </span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <div className="rounded-full bg-green-500/20 p-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      </div>
                      <span className="text-lg text-slate-700">
                        Personalized trading strategies
                      </span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <div className="rounded-full bg-green-500/20 p-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      </div>
                      <span className="text-lg text-slate-700">
                        Risk assessment & alerts
                      </span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <div className="rounded-full bg-green-500/20 p-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                      </div>
                      <span className="text-lg text-slate-700">
                        24/7 market monitoring
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="flex flex-col gap-4 min-[400px]:flex-row">
                  <Link href="/chat">
                    <Button
                      size="lg"
                      className="rounded-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white text-lg font-bold px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      <Bot className="h-5 w-5 mr-2" />
                      Try AI Assistant
                    </Button>
                  </Link>
                  <Link href="/register">
                    <Button
                      variant="outline"
                      size="lg"
                      className="rounded-full text-lg font-bold px-8 py-6 border-2 border-purple-300 text-purple-600 hover:bg-purple-50"
                    >
                      <Globe className="h-5 w-5 mr-2" />
                      View Demo
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="relative mx-auto w-full max-w-[500px]">
                {/* AI Chat Interface Mockup */}
                <div className="relative bg-white rounded-2xl border border-slate-200 p-6 shadow-2xl">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                        <Bot className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-slate-900">
                          AI Trading Assistant
                        </div>
                        <div className="text-xs text-green-500 flex items-center">
                          <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                          Online
                        </div>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                    </div>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-end">
                      <div className="bg-blue-500 text-white rounded-2xl rounded-br-md px-4 py-2 max-w-xs">
                        What's the market outlook for BTC?
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-slate-100 text-slate-900 rounded-2xl rounded-bl-md px-4 py-2 max-w-sm">
                        <div className="flex items-center mb-2">
                          <Bot className="h-4 w-4 mr-2 text-purple-500" />
                          <span className="text-xs font-medium text-purple-600">
                            AI Analysis
                          </span>
                        </div>
                        <div className="text-sm">
                          Based on current market data, BTC shows strong bullish
                          signals with 94% confidence. Technical indicators
                          suggest potential 15-20% upside in the next 30 days.
                        </div>
                        <div className="mt-2 text-xs text-slate-500">
                          Confidence: 94% | Risk: Low | Timeframe: 30 days
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 bg-slate-50 rounded-xl p-3">
                    <input
                      type="text"
                      placeholder="Ask me anything about trading..."
                      className="flex-1 bg-transparent text-sm outline-none"
                      disabled
                    />
                    <button className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                      <ArrowUpRight className="h-4 w-4 text-white" />
                    </button>
                  </div>
                </div>

                {/* Floating elements */}
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center animate-pulse shadow-lg">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <div className="absolute -bottom-4 -left-4 w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full flex items-center justify-center animate-bounce shadow-lg">
                  <BarChart3 className="h-5 w-5 text-white" />
                </div>
                <div className="absolute top-1/3 -left-6 w-6 h-6 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full animate-ping"></div>
                <div className="absolute bottom-1/3 -right-6 w-4 h-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section className="w-full py-12 md:py-24 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-slate-500/10"></div>
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgba(156, 146, 172, 0.15) 1px, transparent 0)`,
                backgroundSize: "20px 20px",
              }}
            ></div>
          </div>

          <div className="container px-4 md:px-6 relative z-10">
            <div className="flex flex-col items-center justify-center space-y-8 text-center">
              <div className="space-y-6">
                <div className="inline-flex items-center rounded-full bg-gradient-to-r from-green-500/20 to-blue-500/20 px-6 py-3 text-sm font-medium text-green-300 border border-green-500/30">
                  <Sparkles className="h-4 w-4 mr-2" />
                  Start Your AI Trading Journey Today
                </div>
                <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-white">
                  Ready to Revolutionize Your{" "}
                  <span className="text-transparent bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text">
                    Trading Strategy?
                  </span>
                </h2>
                <p className="mx-auto max-w-[800px] text-slate-300 md:text-xl/relaxed">
                  Join thousands of successful traders who have transformed
                  their investment approach with our cutting-edge AI technology.
                  Start with a free trial and experience the future of trading.
                </p>
              </div>

              <div className="flex flex-col gap-4 min-[400px]:flex-row">
                <Link href="/register">
                  <Button
                    size="lg"
                    className="rounded-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white text-lg font-bold px-10 py-6 shadow-2xl hover:shadow-green-500/25 transition-all duration-300 group"
                  >
                    <Bot className="h-5 w-5 mr-2 group-hover:scale-110 transition-transform duration-300" />
                    Start Free Trial
                    <ArrowUpRight className="h-5 w-5 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                  </Button>
                </Link>
                <Link href="/chat">
                  <Button
                    variant="outline"
                    size="lg"
                    className="rounded-full text-lg font-bold px-10 py-6 border-2 border-blue-400/50 text-blue-300 hover:bg-blue-500/10 backdrop-blur-sm transition-all duration-300"
                  >
                    <LineChart className="h-5 w-5 mr-2" />
                    View Live Demo
                  </Button>
                </Link>
              </div>

              {/* Trust indicators */}
              <div className="flex flex-wrap items-center justify-center gap-8 pt-8 border-t border-slate-700/50">
                <div className="flex items-center space-x-2 text-slate-400">
                  <Shield className="h-5 w-5 text-green-400" />
                  <span className="text-sm">Bank-Level Security</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-400">
                  <Globe className="h-5 w-5 text-blue-400" />
                  <span className="text-sm">Global Markets</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-400">
                  <Zap className="h-5 w-5 text-yellow-400" />
                  <span className="text-sm">Real-time Execution</span>
                </div>
                <div className="flex items-center space-x-2 text-slate-400">
                  <Brain className="h-5 w-5 text-purple-400" />
                  <span className="text-sm">AI-Powered</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      {/* <footer className="border-t bg-muted/30 py-8 md:py-12"> */}
      <Footer />
      {/* </footer> */}
    </div>
  );
};

export default Index;
