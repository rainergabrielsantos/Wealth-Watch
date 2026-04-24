import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Progress } from "../components/ui/progress";
import { AlertTriangle, TrendingUp, Coffee, ShoppingBag, Sparkles, Send, CreditCard, Target, Loader2 } from "lucide-react";
import { getCreditCardOptimizationAdvice, getLoanBudgetPlan, CreditCardProfile } from "../utils/mockAiAgent";

const myCards: CreditCardProfile[] = [
  { name: "Sapphire Reserve", balance: 1200, limit: 15000, apr: 19.2 },
  { name: "Amex Gold", balance: 4500, limit: 5000, apr: 24.5 },
  { name: "Citi Double Cash", balance: 800, limit: 10000, apr: 15.0 },
];

export function StatementAdvisor() {
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<Array<{ role: "user" | "ai"; message: string }>>([
    {
      role: "ai",
      message: "Hi! I'm your AI financial advisor. How can I help you today?",
    },
  ]);

  // Credit Card AI State
  const [isAnalyzingCredit, setIsAnalyzingCredit] = useState(false);
  const [creditAdvice, setCreditAdvice] = useState<string | null>(null);

  // Loan Planner State
  const [goalName, setGoalName] = useState("");
  const [isPlanningGoal, setIsPlanningGoal] = useState(false);
  const [goalPlan, setGoalPlan] = useState<string | null>(null);

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;

    setChatHistory((prev) => [
      ...prev,
      { role: "user", message: chatMessage },
      {
        role: "ai",
        message: "That's a great question! Based on your spending patterns, I recommend creating a dedicated budget category for that expense. Let's start tracking it this month.",
      },
    ]);
    setChatMessage("");
  };

  const handleAnalyzeCredit = async () => {
    setIsAnalyzingCredit(true);
    setCreditAdvice(null);
    const advice = await getCreditCardOptimizationAdvice(myCards);
    setCreditAdvice(advice);
    setIsAnalyzingCredit(false);
  };

  const handlePlanGoal = async () => {
    if (!goalName) return;
    setIsPlanningGoal(true);
    setGoalPlan(null);
    // Mock user income and savings
    const plan = await getLoanBudgetPlan(goalName, 6500, 12000);
    setGoalPlan(plan);
    setIsPlanningGoal(false);
  };

  return (
    <div className="p-6 space-y-6 pb-24">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-3xl text-primary flex items-center gap-2">
          <Sparkles className="w-8 h-8 text-accent" /> AI Advisor
        </h1>
        <p className="text-muted-foreground">Smart insights and planning</p>
      </div>

      <Tabs defaultValue="credit" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3 rounded-2xl">
          <TabsTrigger value="credit" className="rounded-2xl">Credit Cards</TabsTrigger>
          <TabsTrigger value="goals" className="rounded-2xl">Goal Planner</TabsTrigger>
          <TabsTrigger value="chat" className="rounded-2xl">Ask AI</TabsTrigger>
        </TabsList>

        {/* Credit Card Optimization Tab */}
        <TabsContent value="credit" className="space-y-4">
          <Card className="p-6 rounded-2xl shadow-md">
            <h3 className="mb-4 text-primary flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-accent" /> Your Credit Profile
            </h3>
            <div className="space-y-4">
              {myCards.map((card, idx) => {
                const utilization = (card.balance / card.limit) * 100;
                const isHigh = utilization > 30;
                return (
                  <div key={idx} className="p-4 rounded-2xl bg-muted/30 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-sm">{card.name}</span>
                      <span className="text-xs text-muted-foreground">{card.apr}% APR</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span>${card.balance.toLocaleString()} / ${card.limit.toLocaleString()}</span>
                      <span className={isHigh ? "text-destructive font-bold" : "text-accent"}>
                        {utilization.toFixed(1)}% Util
                      </span>
                    </div>
                    <Progress value={utilization} className={`h-2 ${isHigh ? "[&>div]:bg-destructive" : "[&>div]:bg-accent"}`} />
                  </div>
                );
              })}
            </div>
            
            <div className="mt-6">
              <Button 
                onClick={handleAnalyzeCredit} 
                disabled={isAnalyzingCredit}
                className="w-full rounded-2xl bg-primary"
              >
                {isAnalyzingCredit ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Sparkles className="w-4 h-4 mr-2" />}
                {isAnalyzingCredit ? "Analyzing Profile..." : "AI Optimization Scan"}
              </Button>
            </div>

            {creditAdvice && (
              <div className="mt-4 p-4 rounded-2xl bg-accent/10 border border-accent/20 animate-in fade-in slide-in-from-bottom-2">
                <div className="flex items-start gap-3">
                  <Sparkles className="w-5 h-5 text-accent mt-0.5" />
                  <p className="text-sm text-foreground leading-relaxed">{creditAdvice}</p>
                </div>
              </div>
            )}
          </Card>
        </TabsContent>

        {/* Goal Planner Tab */}
        <TabsContent value="goals" className="space-y-4">
          <Card className="p-6 rounded-2xl shadow-md">
            <h3 className="mb-4 text-primary flex items-center gap-2">
              <Target className="w-5 h-5 text-primary" /> AI Goal Planner
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Describe a major future purchase (e.g., "Buy a $30k car in 2 years"). The AI will analyze your cash flow and build a custom savings/loan strategy.
            </p>
            <div className="space-y-4">
              <div className="space-y-2">
                <Input 
                  placeholder="e.g. Save $50,000 for a house downpayment in 3 years"
                  value={goalName}
                  onChange={(e) => setGoalName(e.target.value)}
                  className="rounded-2xl"
                />
              </div>
              <Button 
                onClick={handlePlanGoal} 
                disabled={isPlanningGoal || !goalName}
                className="w-full rounded-2xl bg-primary"
              >
                {isPlanningGoal ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Target className="w-4 h-4 mr-2" />}
                {isPlanningGoal ? "Running Simulations..." : "Generate Plan"}
              </Button>
            </div>

            {goalPlan && (
              <div className="mt-6 p-5 rounded-2xl bg-muted/40 border border-border animate-in fade-in slide-in-from-bottom-2">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4 text-primary" />
                  </div>
                  <div className="space-y-2">
                    {goalPlan.split('\n').map((line, idx) => (
                      <p key={idx} className="text-sm text-foreground">{line}</p>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </Card>
        </TabsContent>

        {/* General AI Chat Tab */}
        <TabsContent value="chat" className="space-y-4">
          <Card className="p-6 rounded-2xl shadow-md flex flex-col h-[60vh]">
            <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
              {chatHistory.map((chat, index) => (
                <div
                  key={index}
                  className={`flex ${chat.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] p-4 rounded-2xl ${
                      chat.role === "user"
                        ? "bg-primary text-white rounded-br-sm"
                        : "bg-muted/50 text-foreground rounded-bl-sm"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{chat.message}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2 pt-2 border-t">
              <Input
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Ask about spending anomalies..."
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
        </TabsContent>
      </Tabs>
    </div>
  );
}
