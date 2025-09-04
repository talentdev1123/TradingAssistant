import Link from "next/link";
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Bot,
  TrendingUp,
  BarChart3,
  Wallet,
  Shield,
  Globe,
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  Linkedin,
  Github,
  Brain,
} from "lucide-react";
import Image from "next/image";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-slate-500/10"></div>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(156, 146, 172, 0.15) 1px, transparent 0)`,
            backgroundSize: "20px 20px",
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Main footer content */}
        <div className="py-16">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Brand column */}
            <div className="lg:col-span-1">
              <Link href="/" className="flex items-center space-x-3 mb-6 group">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <Brain className="h-6 w-6 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                  </div>
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-bold bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
                    TradeSmartAI
                  </span>
                  <span className="text-xs text-slate-400 -mt-1">
                    AI Trading Platform
                  </span>
                </div>
              </Link>
              <p className="text-slate-300 mb-6 leading-relaxed">
                Revolutionizing trading with advanced AI technology. Make
                smarter investment decisions with our cutting-edge platform and
                intelligent assistant.
              </p>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-slate-800/50 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-500/20 transition-all duration-300 group"
                  aria-label="Twitter"
                >
                  <Twitter className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-slate-800/50 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-blue-500/20 transition-all duration-300 group"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-slate-800/50 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-purple-500/20 transition-all duration-300 group"
                  aria-label="GitHub"
                >
                  <Github className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-slate-800/50 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-red-500/20 transition-all duration-300 group"
                  aria-label="YouTube"
                >
                  <Youtube className="h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                </a>
              </div>
            </div>

            {/* Trading Platform Links */}
            <div>
              <h4 className="font-bold text-lg mb-6 text-white flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-blue-400" />
                Trading Platform
              </h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/dashboard"
                    className="text-slate-300 hover:text-white transition-all duration-300 flex items-center group"
                  >
                    <ArrowUpRight className="h-4 w-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    href="/chat"
                    className="text-slate-300 hover:text-white transition-all duration-300 flex items-center group"
                  >
                    <ArrowUpRight className="h-4 w-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    AI Assistant
                  </Link>
                </li>
                <li>
                  <Link
                    href="/portfolio"
                    className="text-slate-300 hover:text-white transition-all duration-300 flex items-center group"
                  >
                    <ArrowUpRight className="h-4 w-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    Portfolio
                  </Link>
                </li>
                <li>
                  <Link
                    href="/analytics"
                    className="text-slate-300 hover:text-white transition-all duration-300 flex items-center group"
                  >
                    <ArrowUpRight className="h-4 w-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    Analytics
                  </Link>
                </li>
                <li>
                  <Link
                    href="/register"
                    className="text-slate-300 hover:text-white transition-all duration-300 flex items-center group"
                  >
                    <ArrowUpRight className="h-4 w-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    Get Started
                  </Link>
                </li>
              </ul>
            </div>

            {/* Resources Links */}
            <div>
              <h4 className="font-bold text-lg mb-6 text-white flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-green-400" />
                Resources
              </h4>
              <ul className="space-y-3">
                <li>
                  <Link
                    href="/"
                    className="text-slate-300 hover:text-white transition-all duration-300 flex items-center group"
                  >
                    <ArrowUpRight className="h-4 w-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    Trading Guide
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="text-slate-300 hover:text-white transition-all duration-300 flex items-center group"
                  >
                    <ArrowUpRight className="h-4 w-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    Market Analysis
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="text-slate-300 hover:text-white transition-all duration-300 flex items-center group"
                  >
                    <ArrowUpRight className="h-4 w-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    API Documentation
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="text-slate-300 hover:text-white transition-all duration-300 flex items-center group"
                  >
                    <ArrowUpRight className="h-4 w-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    Help Center
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="text-slate-300 hover:text-white transition-all duration-300 flex items-center group"
                  >
                    <ArrowUpRight className="h-4 w-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    Community
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company & Contact */}
            <div>
              <h4 className="font-bold text-lg mb-6 text-white flex items-center">
                <Shield className="h-5 w-5 mr-2 text-purple-400" />
                Company
              </h4>
              <ul className="space-y-3 mb-6">
                <li>
                  <Link
                    href="/"
                    className="text-slate-300 hover:text-white transition-all duration-300 flex items-center group"
                  >
                    <ArrowUpRight className="h-4 w-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="text-slate-300 hover:text-white transition-all duration-300 flex items-center group"
                  >
                    <ArrowUpRight className="h-4 w-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="text-slate-300 hover:text-white transition-all duration-300 flex items-center group"
                  >
                    <ArrowUpRight className="h-4 w-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="text-slate-300 hover:text-white transition-all duration-300 flex items-center group"
                  >
                    <ArrowUpRight className="h-4 w-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="text-slate-300 hover:text-white transition-all duration-300 flex items-center group"
                  >
                    <ArrowUpRight className="h-4 w-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    Terms of Service
                  </Link>
                </li>
              </ul>

              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center text-slate-300">
                  <Mail className="h-4 w-4 mr-3 text-blue-400" />
                  <span className="text-sm">support@tradesmartai.com</span>
                </div>
                <div className="flex items-center text-slate-300">
                  <Phone className="h-4 w-4 mr-3 text-green-400" />
                  <span className="text-sm">+1 (555) 123-4567</span>
                </div>
                <div className="flex items-center text-slate-300">
                  <MapPin className="h-4 w-4 mr-3 text-purple-400" />
                  <span className="text-sm">San Francisco, CA</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom section */}
        <div className="border-t border-slate-700/50 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-6">
              <p className="text-slate-400 text-sm">
                © {currentYear} TradeSmartAI. All rights reserved.
              </p>
              <div className="flex items-center space-x-2 text-slate-400">
                <Globe className="h-4 w-4" />
                <span className="text-sm">English (US)</span>
              </div>
            </div>
            <div className="flex items-center space-x-6">
              <Link
                href="/"
                className="text-slate-400 hover:text-white text-sm transition-all duration-300"
              >
                Privacy
              </Link>
              <Link
                href="/"
                className="text-slate-400 hover:text-white text-sm transition-all duration-300"
              >
                Terms
              </Link>
              <Link
                href="/"
                className="text-slate-400 hover:text-white text-sm transition-all duration-300"
              >
                Cookies
              </Link>
              <Link
                href="/"
                className="text-slate-400 hover:text-white text-sm transition-all duration-300"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
