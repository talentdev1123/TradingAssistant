"use client";

import { useState, useEffect } from "react";
import { Wifi, WifiOff, AlertCircle, CheckCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ConnectionStatusProps {
  isConnected: boolean;
  error?: string | null;
  lastUpdate?: number;
}

export function ConnectionStatus({
  isConnected,
  error,
  lastUpdate,
}: ConnectionStatusProps) {
  const [lastUpdateText, setLastUpdateText] = useState<string>("");

  useEffect(() => {
    if (!lastUpdate) return;

    const updateText = () => {
      const now = Date.now();
      const diff = now - lastUpdate;

      if (diff < 1000) {
        setLastUpdateText("Just now");
      } else if (diff < 60000) {
        setLastUpdateText(`${Math.floor(diff / 1000)}s ago`);
      } else if (diff < 3600000) {
        setLastUpdateText(`${Math.floor(diff / 60000)}m ago`);
      } else {
        setLastUpdateText(`${Math.floor(diff / 3600000)}h ago`);
      }
    };

    updateText();
    const interval = setInterval(updateText, 1000);

    return () => clearInterval(interval);
  }, [lastUpdate]);

  if (error) {
    return (
      <div className="flex items-center gap-2 text-red-600">
        <AlertCircle className="h-4 w-4" />
        <span className="text-sm">Connection Error</span>
        <Badge variant="destructive" className="text-xs">
          {error}
        </Badge>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {isConnected ? (
        <>
          <Wifi className="h-4 w-4 text-green-500" />
          <span className="text-sm text-green-600">Live Data</span>
          {lastUpdateText && (
            <Badge variant="outline" className="text-xs text-slate-600">
              {lastUpdateText}
            </Badge>
          )}
        </>
      ) : (
        <>
          <WifiOff className="h-4 w-4 text-red-500" />
          <span className="text-sm text-red-600">Disconnected</span>
          <Badge variant="destructive" className="text-xs">
            Reconnecting...
          </Badge>
        </>
      )}
    </div>
  );
}
