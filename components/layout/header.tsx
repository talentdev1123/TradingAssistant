"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  LogOut,
  User,
  Loader2,
  Bot,
  TrendingUp,
  Menu,
  X,
  Settings,
  BarChart3,
  Wallet,
  Brain,
} from "lucide-react";
import { useAuth } from "@/lib/context/auth-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";

export function Header() {
  const pathname = usePathname();
  const { signOut, userInfo } = useAuth();
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const router = useRouter();

  const handleSignOut = async () => {
    if (isSigningOut) return; // Prevent multiple sign out attempts

    try {
      setIsSigningOut(true);
      await signOut();
      router.push("/");
      router.refresh();
    } catch (error) {
      console.error("Error signing out:", error);
      setIsSigningOut(false);
    } finally {
      setIsSigningOut(false);
    }
  };

  return (
    <>
      {isSigningOut && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="flex flex-col items-center gap-4 bg-white rounded-2xl p-8 shadow-2xl">
            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
            <p className="text-lg font-medium text-slate-900">Signing out...</p>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-50 w-full bg-slate-900/95 backdrop-blur-xl border-b border-slate-700/50 shadow-2xl">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex h-16 items-center justify-between">
            {/* Logo Section */}
            <Link href="/" className="flex items-center gap-3 group">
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

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              <Link
                href="/dashboard"
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                  pathname === "/dashboard"
                    ? "bg-blue-500/20 text-blue-300 border border-blue-400/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                }`}
              >
                <BarChart3 className="h-4 w-4" />
                Dashboard
              </Link>
              <Link
                href="/chat"
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                  pathname === "/chat"
                    ? "bg-purple-500/20 text-purple-300 border border-purple-400/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                }`}
              >
                <Bot className="h-4 w-4" />
                AI Assistant
              </Link>
              <Link
                href="/portfolio"
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                  pathname === "/portfolio"
                    ? "bg-green-500/20 text-green-300 border border-green-400/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                }`}
              >
                <Wallet className="h-4 w-4" />
                Portfolio
              </Link>
              <Link
                href="/analytics"
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
                  pathname === "/analytics"
                    ? "bg-orange-500/20 text-orange-300 border border-orange-400/30"
                    : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                }`}
              >
                <TrendingUp className="h-4 w-4" />
                Analytics
              </Link>
            </nav>

            {/* User Actions */}
            <div className="flex items-center gap-3">
              {userInfo ? (
                <>
                  {/* User Profile Dropdown */}
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant="ghost"
                        className="relative h-10 w-10 rounded-full hover:bg-slate-800/50 transition-colors duration-300"
                      >
                        <Avatar className="h-10 w-10 ring-2 ring-blue-400/30">
                          <AvatarFallback className="bg-gradient-to-br from-blue-500 to-purple-500 text-white font-semibold">
                            {userInfo?.full_name?.charAt(0).toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent
                      className="w-64 p-2"
                      align="end"
                      forceMount
                    >
                      <DropdownMenuLabel className="font-normal p-3">
                        <div className="flex flex-col space-y-1">
                          <p className="font-semibold text-slate-900">
                            {userInfo?.full_name || "User"}
                          </p>
                          <p className="text-sm text-slate-500">
                            Trading Account
                          </p>
                        </div>
                      </DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem asChild className="p-2">
                        <Link
                          href="/profile"
                          className="cursor-pointer flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50"
                        >
                          <User className="h-4 w-4 text-slate-500" />
                          <span>Profile Settings</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild className="p-2">
                        <Link
                          href="/settings"
                          className="cursor-pointer flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50"
                        >
                          <Settings className="h-4 w-4 text-slate-500" />
                          <span>Preferences</span>
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem
                        onClick={handleSignOut}
                        className="cursor-pointer p-2"
                        disabled={isSigningOut}
                      >
                        <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-red-50 text-red-600">
                          <LogOut className="h-4 w-4" />
                          <span>
                            {isSigningOut ? "Signing out..." : "Sign out"}
                          </span>
                        </div>
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </>
              ) : (
                <>
                  {/* Auth Buttons */}
                  <Link href="/login">
                    <Button
                      variant="ghost"
                      className="font-medium text-slate-300 hover:text-white hover:bg-slate-800/50 px-4 py-2 rounded-xl transition-all duration-300"
                    >
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/register">
                    <Button className="font-medium bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-6 py-2 rounded-xl shadow-lg hover:shadow-blue-500/25 transition-all duration-300">
                      Get Started
                    </Button>
                  </Link>
                </>
              )}

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden p-2"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="lg:hidden border-t border-slate-700/50 py-4">
              <nav className="flex flex-col space-y-2">
                <Link
                  href="/dashboard"
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                    pathname === "/dashboard"
                      ? "bg-blue-500/20 text-blue-300 border border-blue-400/30"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <BarChart3 className="h-5 w-5" />
                  Dashboard
                </Link>
                <Link
                  href="/chat"
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                    pathname === "/chat"
                      ? "bg-purple-500/20 text-purple-300 border border-purple-400/30"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Bot className="h-5 w-5" />
                  AI Assistant
                </Link>
                <Link
                  href="/portfolio"
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                    pathname === "/portfolio"
                      ? "bg-green-500/20 text-green-300 border border-green-400/30"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <Wallet className="h-5 w-5" />
                  Portfolio
                </Link>
                <Link
                  href="/analytics"
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                    pathname === "/analytics"
                      ? "bg-orange-500/20 text-orange-300 border border-orange-400/30"
                      : "text-slate-300 hover:text-white hover:bg-slate-800/50"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <TrendingUp className="h-5 w-5" />
                  Analytics
                </Link>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
}
