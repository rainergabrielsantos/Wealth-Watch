import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { AlertTriangle, TrendingUp, Coffee, ShoppingBag, Sparkles, Send } from "lucide-react";

const spendingAnomalies = [
  {
    id: 1,
    icon: Coffee,
    category: "Coffee & Cafes",
    message: "You spent 15% more on coffee this month",
    detail: "$127 vs $110 average",
    severity: "warning",
    aiAdvice: "Consider making coffee at home 2-3 times per week. This could save you $40-60 monthly, or $480-720 annually!",
  },
  {
    id: 2,
    icon: ShoppingBag,
    category: "Online Shopping",
    message: "Shopping increased by 42% this month",
    detail: "$456 vs $321 average",
    severity: "alert",
    aiAdvice: "Your online shopping is trending up. Try the 24-hour rule: wait 24 hours before making non-essential purchases to reduce impulse buying.",
  },
  {
    id: 3,
    icon: TrendingUp,
    category: "Subscriptions",
    message: "Great job! You saved on subscriptions",
    detail: "Canceled 2 unused services",
    severity: "success",
    aiAdvice: "Excellent work canceling unused subscriptions! You're now saving $29/month. Keep reviewing your subscriptions quarterly.",
  },
  {
    id: 4,
    icon: AlertTriangle,
    category: "Dining Out",
    message: "Dining expenses are 28% above budget",
    detail: "$384 vs $300 budget",
    severity: "alert",
    aiAdvice: "You're over budget on dining. Try meal prepping on Sundays and setting a weekly dining-out limit of $75 to stay on track.",
  },
];

const aiInsights = [
  {
    id: 1,
    type: "tip",
    message: "Based on your spending patterns, you could save an extra $245/month by:",
    suggestions: [
      "Reducing coffee shop visits by 50% ($40 saved)",
      "Setting a strict dining budget ($84 saved)",
      "Using cashback credit cards for groceries ($32 saved)",
      "Negotiating lower insurance rates ($89 saved)",
    ],
  },
];

export function StatementAdvisor() {
  const [selectedAnomaly, setSelectedAnomaly] = useState<number | null>(null);
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<Array<{ role: "user" | "ai"; message: string }>>([
    {
      role: "ai",
      message: "Hi! I'm your AI financial advisor. I've analyzed your spending and found some interesting patterns. How can I help you today?",
    },
  ]);

  const handleAskAI = (anomalyId: number) => {
    setSelectedAnomaly(anomalyId === selectedAnomaly ? null : anomalyId);
  };

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;

    setChatHistory((prev) => [
      ...prev,
      { role: "user", message: chatMessage },
      {
        role: "ai",
        message: "Based on your spending patterns, I recommend creating a dedicated budget category for that expense. Would you like me to help you set that up?",
      },
    ]);
    setChatMessage("");
  };

  return (
    <div className="p-6 space-y-6 pb-24">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-3xl text-primary">Statement Advisor</h1>
        <p className="text-muted-foreground">AI-powered spending insights</p>
      </div>

      {/* AI Insights Summary */}
      <Card className="p-6 rounded-2xl shadow-md bg-gradient-to-br from-accent/10 to-accent/5 border border-accent/20">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-2xl bg-accent/20 flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-6 h-6 text-accent" />
          </div>
          <div className="space-y-3 flex-1">
            <h3 className="text-primary">AI Savings Opportunity</h3>
            <p className="text-sm text-foreground">
              {aiInsights[0].message}
            </p>
            <ul className="space-y-2">
              {aiInsights[0].suggestions.map((suggestion, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <span className="text-accent mt-0.5">•</span>
                  <span className="text-foreground">{suggestion}</span>
                </li>
              ))}
            </ul>
            <Button className="w-full rounded-2xl bg-accent hover:bg-accent/90 mt-3">
              Create Savings Plan
            </Button>
          </div>
        </div>
      </Card>

      {/* Spending Anomalies */}
      <div className="space-y-3">
        <h3 className="text-primary">Spending Anomalies</h3>
        {spendingAnomalies.map((anomaly) => {
          const Icon = anomaly.icon;
          const isExpanded = selectedAnomaly === anomaly.id;

          return (
            <Card
              key={anomaly.id}
              className={`rounded-2xl shadow-md overflow-hidden transition-all ${
                anomaly.severity === "alert"
                  ? "border-destructive/30"
                  : anomaly.severity === "warning"
                  ? "border-secondary/30"
                  : "border-accent/30"
              }`}
            >
              <div className="p-5">
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                      anomaly.severity === "alert"
                        ? "bg-destructive/10"
                        : anomaly.severity === "warning"
                        ? "bg-secondary/10"
                        : "bg-accent/10"
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 ${
                        anomaly.severity === "alert"
                          ? "text-destructive"
                          : anomaly.severity === "warning"
                          ? "text-secondary"
                          : "text-accent"
                      }`}
                    />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div>
                      <h4 className="text-sm text-foreground">{anomaly.category}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{anomaly.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{anomaly.detail}</p>
                    </div>
                    <Button
                      onClick={() => handleAskAI(anomaly.id)}
                      variant="outline"
                      size="sm"
                      className="rounded-2xl mt-2"
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      {isExpanded ? "Hide" : "Ask AI"}
                    </Button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="mt-4 p-4 rounded-2xl bg-muted/50 border-l-4 border-accent">
                    <div className="flex items-start gap-2">
                      <Sparkles className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <div className="space-y-2">
                        <p className="text-xs text-muted-foreground">AI Recommendation</p>
                        <p className="text-sm text-foreground">{anomaly.aiAdvice}</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* AI Chat Interface */}
      <Card className="p-6 rounded-2xl shadow-md">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-accent" />
          <h3 className="text-primary">Chat with AI Advisor</h3>
        </div>

        <div className="space-y-4 mb-4 max-h-80 overflow-y-auto">
          {chatHistory.map((chat, index) => (
            <div
              key={index}
              className={`flex ${chat.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] p-4 rounded-2xl ${
                  chat.role === "user"
                    ? "bg-primary text-white rounded-br-sm"
                    : "bg-muted/50 text-foreground rounded-bl-sm"
                }`}
              >
                <p className="text-sm">{chat.message}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          <Input
            value={chatMessage}
            onChange={(e) => setChatMessage(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
            placeholder="Ask me anything about your finances..."
            className="rounded-2xl flex-1"
          />
          <Button
            onClick={handleSendMessage}
            className="rounded-2xl bg-accent hover:bg-accent/90 px-4"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" className="rounded-2xl h-auto py-4 flex-col gap-2">
          <TrendingUp className="w-6 h-6 text-accent" />
          <span className="text-xs">Spending Trends</span>
        </Button>
        <Button variant="outline" className="rounded-2xl h-auto py-4 flex-col gap-2">
          <AlertTriangle className="w-6 h-6 text-secondary" />
          <span className="text-xs">Budget Alerts</span>
        </Button>
      </div>
    </div>
  );
}
