"use client";

import { useState, useEffect } from "react";
import {
  X,
  Bell,
  BellOff,
  AlertTriangle,
  CheckCircle,
  Info,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AIInsight, TradeAlert } from "@/lib/websocket";

interface NotificationProps {
  id: string;
  type: "info" | "success" | "warning" | "error";
  title: string;
  message: string;
  timestamp: number;
  onDismiss: (id: string) => void;
  autoClose?: boolean;
  duration?: number;
}

function Notification({
  id,
  type,
  title,
  message,
  timestamp,
  onDismiss,
  autoClose = true,
  duration = 5000,
}: NotificationProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (autoClose) {
      const timer = setTimeout(() => {
        setIsVisible(false);
        setTimeout(() => onDismiss(id), 300);
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [id, autoClose, duration, onDismiss]);

  const handleDismiss = () => {
    setIsVisible(false);
    setTimeout(() => onDismiss(id), 300);
  };

  const getIcon = () => {
    switch (type) {
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case "warning":
        return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
      case "error":
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      default:
        return <Info className="h-5 w-5 text-blue-500" />;
    }
  };

  const getBgColor = () => {
    switch (type) {
      case "success":
        return "bg-green-50 border-green-200";
      case "warning":
        return "bg-yellow-50 border-yellow-200";
      case "error":
        return "bg-red-50 border-red-200";
      default:
        return "bg-blue-50 border-blue-200";
    }
  };

  const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;

    if (diff < 60000) {
      return "Just now";
    } else if (diff < 3600000) {
      return `${Math.floor(diff / 60000)}m ago`;
    } else {
      return `${Math.floor(diff / 3600000)}h ago`;
    }
  };

  if (!isVisible) return null;

  return (
    <div
      className={`p-4 rounded-lg border shadow-lg transition-all duration-300 ${getBgColor()}`}
    >
      <div className="flex items-start gap-3">
        {getIcon()}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-slate-900">{title}</h4>
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-500">
                {formatTime(timestamp)}
              </span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDismiss}
                className="h-6 w-6 p-0"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <p className="text-sm text-slate-600 mt-1">{message}</p>
        </div>
      </div>
    </div>
  );
}

interface NotificationCenterProps {
  insights: AIInsight[];
  alerts: TradeAlert[];
  onDismissInsight: (id: string) => void;
  onDismissAlert: (id: string) => void;
  maxNotifications?: number;
}

export function NotificationCenter({
  insights,
  alerts,
  onDismissInsight,
  onDismissAlert,
  maxNotifications = 10,
}: NotificationCenterProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationProps[]>([]);

  // Convert insights and alerts to notifications
  useEffect(() => {
    const newNotifications: NotificationProps[] = [];

    // Add recent insights
    insights.slice(0, 5).forEach((insight) => {
      newNotifications.push({
        id: insight.id,
        type:
          insight.priority === "high"
            ? "warning"
            : insight.priority === "medium"
            ? "info"
            : "info",
        title: insight.title,
        message: insight.message,
        timestamp: insight.timestamp,
        onDismiss: onDismissInsight,
        autoClose: insight.priority !== "high",
      });
    });

    // Add recent alerts
    alerts.slice(0, 5).forEach((alert) => {
      newNotifications.push({
        id: alert.id,
        type:
          alert.action === "buy"
            ? "success"
            : alert.action === "sell"
            ? "warning"
            : "info",
        title: `${alert.action.toUpperCase()} Alert: ${alert.symbol}`,
        message: alert.reason,
        timestamp: alert.timestamp,
        onDismiss: onDismissAlert,
        autoClose: false,
      });
    });

    // Sort by timestamp (newest first) and limit
    setNotifications(
      newNotifications
        .sort((a, b) => b.timestamp - a.timestamp)
        .slice(0, maxNotifications)
    );
  }, [insights, alerts, onDismissInsight, onDismissAlert, maxNotifications]);

  const unreadCount = notifications.length;

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="relative"
      >
        {isOpen ? (
          <BellOff className="h-4 w-4" />
        ) : (
          <Bell className="h-4 w-4" />
        )}
        {unreadCount > 0 && (
          <Badge
            variant="destructive"
            className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0 text-xs"
          >
            {unreadCount > 9 ? "9+" : unreadCount}
          </Badge>
        )}
      </Button>

      {isOpen && (
        <div className="absolute right-0 top-12 w-80 bg-white rounded-lg shadow-xl border z-50 max-h-96 overflow-y-auto">
          <div className="p-4 border-b">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Notifications</h3>
              <Badge variant="outline">{unreadCount} unread</Badge>
            </div>
          </div>

          <div className="p-4 space-y-3">
            {notifications.length === 0 ? (
              <div className="text-center py-8 text-slate-500">
                <Bell className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p>No notifications</p>
              </div>
            ) : (
              notifications.map((notification) => (
                <Notification key={notification.id} {...notification} />
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// Toast notification system
interface Toast {
  id: string;
  type: "info" | "success" | "warning" | "error";
  title: string;
  message: string;
  duration?: number;
}

export function useToast() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (toast: Omit<Toast, "id">) => {
    const id = `toast_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const newToast = { ...toast, id };

    setToasts((prev) => [...prev, newToast]);

    // Auto remove after duration
    const duration = toast.duration || 5000;
    setTimeout(() => {
      removeToast(id);
    }, duration);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  const ToastContainer = () => (
    <div className="fixed top-4 right-4 z-50 space-y-2">
      {toasts.map((toast) => (
        <Notification
          key={toast.id}
          id={toast.id}
          type={toast.type}
          title={toast.title}
          message={toast.message}
          timestamp={Date.now()}
          onDismiss={removeToast}
          autoClose={true}
          duration={toast.duration}
        />
      ))}
    </div>
  );

  return { addToast, removeToast, ToastContainer };
}
