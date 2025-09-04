const WebSocket = require("ws");
const http = require("http");

// Create HTTP server
const server = http.createServer();

// Create WebSocket server
const wss = new WebSocket.Server({ server });

// Store connected clients
const clients = new Set();

// Mock data generators
function generateMarketData(symbol) {
  const basePrices = {
    BTC: 45000,
    ETH: 3200,
    AAPL: 190,
    TSLA: 240,
    NVDA: 450,
    GOOGL: 125,
    MSFT: 380,
    AMZN: 150,
  };

  const basePrice = basePrices[symbol] || 100;
  const change = (Math.random() - 0.5) * 0.02; // 2% volatility
  const newPrice = basePrice * (1 + change);
  const changeAmount = newPrice - basePrice;
  const changePercent = (changeAmount / basePrice) * 100;

  return {
    symbol,
    price: Math.round(newPrice * 100) / 100,
    change: Math.round(changeAmount * 100) / 100,
    changePercent: Math.round(changePercent * 100) / 100,
    volume: Math.floor(Math.random() * 1000000) + 100000,
    timestamp: Date.now(),
  };
}

function generatePortfolioUpdate() {
  const baseValue = 125430.5;
  const change = (Math.random() - 0.5) * 2000;
  const newValue = baseValue + change;
  const changePercent = (change / baseValue) * 100;

  return {
    totalValue: Math.round(newValue * 100) / 100,
    dayChange: Math.round(change * 100) / 100,
    dayChangePercent: Math.round(changePercent * 100) / 100,
    timestamp: Date.now(),
  };
}

function generateAIInsight() {
  const types = ["prediction", "risk", "opportunity", "alert"];
  const priorities = ["low", "medium", "high"];

  const insights = {
    prediction: {
      title: "Market Direction Prediction",
      message:
        "AI predicts bullish trend for next 30 days based on technical indicators",
    },
    risk: {
      title: "Portfolio Risk Alert",
      message:
        "High volatility detected in technology sector. Consider rebalancing",
    },
    opportunity: {
      title: "Trading Opportunity",
      message: "Strong buy signal detected for NVDA based on earnings momentum",
    },
    alert: {
      title: "Price Alert Triggered",
      message: "BTC has reached your target price. Consider taking profits",
    },
  };

  const type = types[Math.floor(Math.random() * types.length)];
  const insight = insights[type];
  const priority = priorities[Math.floor(Math.random() * priorities.length)];

  return {
    id: `insight_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    type,
    title: insight.title,
    message: insight.message,
    confidence: Math.floor(Math.random() * 30) + 70,
    priority,
    timestamp: Date.now(),
  };
}

function generateTradeAlert() {
  const symbols = ["BTC", "ETH", "AAPL", "TSLA", "NVDA"];
  const actions = ["buy", "sell", "hold"];
  const reasons = [
    "Strong technical indicators suggest upward momentum",
    "Overbought conditions detected, consider profit taking",
    "Support level holding, maintain current position",
  ];

  const symbol = symbols[Math.floor(Math.random() * symbols.length)];
  const action = actions[Math.floor(Math.random() * actions.length)];
  const reason = reasons[Math.floor(Math.random() * reasons.length)];

  return {
    id: `alert_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    symbol,
    action,
    price: Math.round((Math.random() * 1000 + 100) * 100) / 100,
    reason,
    confidence: Math.floor(Math.random() * 25) + 75,
    timestamp: Date.now(),
  };
}

// Broadcast data to all connected clients
function broadcast(data) {
  const message = JSON.stringify(data);
  clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(message);
    }
  });
}

// Handle WebSocket connections
wss.on("connection", (ws) => {
  console.log("New client connected");
  clients.add(ws);

  // Send welcome message
  ws.send(
    JSON.stringify({
      type: "connected",
      message: "Connected to TradeSmartAI WebSocket server",
    })
  );

  // Handle incoming messages
  ws.on("message", (data) => {
    try {
      const message = JSON.parse(data);
      console.log("Received message:", message);

      switch (message.type) {
        case "subscribe":
          console.log(`Client subscribed to ${message.symbol}`);
          break;
        case "unsubscribe":
          console.log(`Client unsubscribed from ${message.symbol}`);
          break;
        case "get_portfolio":
          // Send current portfolio data
          ws.send(
            JSON.stringify({
              type: "portfolio_update",
              payload: generatePortfolioUpdate(),
            })
          );
          break;
        case "get_market_data":
          // Send market data for requested symbols
          message.symbols.forEach((symbol) => {
            ws.send(
              JSON.stringify({
                type: "market_data",
                payload: generateMarketData(symbol),
              })
            );
          });
          break;
      }
    } catch (error) {
      console.error("Error parsing message:", error);
    }
  });

  // Handle client disconnect
  ws.on("close", () => {
    console.log("Client disconnected");
    clients.delete(ws);
  });

  // Handle errors
  ws.on("error", (error) => {
    console.error("WebSocket error:", error);
    clients.delete(ws);
  });
});

// Start data broadcasting
const symbols = ["BTC", "ETH", "AAPL", "TSLA", "NVDA", "GOOGL", "MSFT", "AMZN"];

// Broadcast market data every 2-5 seconds
setInterval(() => {
  if (clients.size > 0) {
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    broadcast({
      type: "market_data",
      payload: generateMarketData(symbol),
    });
  }
}, 2000 + Math.random() * 3000);

// Broadcast portfolio updates every 5 seconds
setInterval(() => {
  if (clients.size > 0) {
    broadcast({
      type: "portfolio_update",
      payload: generatePortfolioUpdate(),
    });
  }
}, 5000);

// Broadcast AI insights every 30 seconds
setInterval(() => {
  if (clients.size > 0) {
    broadcast({
      type: "ai_insight",
      payload: generateAIInsight(),
    });
  }
}, 30000);

// Broadcast trade alerts every 45 seconds
setInterval(() => {
  if (clients.size > 0) {
    broadcast({
      type: "trade_alert",
      payload: generateTradeAlert(),
    });
  }
}, 45000);

// Start server
const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
  console.log(`WebSocket server running on port ${PORT}`);
  console.log(`Connect to: ws://localhost:${PORT}`);
});
