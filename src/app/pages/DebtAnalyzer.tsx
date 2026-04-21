import { useState } from "react";
import { Card } from "../components/ui/card";
import { Slider } from "../components/ui/slider";
import { Button } from "../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { TrendingDown, Calculator, Sparkles, CreditCard } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";

const debts = [
  { id: 1, name: "Credit Card 1", balance: 5200, rate: 18.99, minPayment: 125 },
  { id: 2, name: "Credit Card 2", balance: 3100, rate: 21.5, minPayment: 85 },
  { id: 3, name: "Student Loan", balance: 12000, rate: 4.5, minPayment: 150 },
  { id: 4, name: "Car Loan", balance: 8500, rate: 6.2, minPayment: 280 },
];

const snowballTimeline = [
  { month: "Month 1", remaining: 28800, paid: 0 },
  { month: "Month 6", remaining: 24500, paid: 4300 },
  { month: "Month 12", remaining: 19200, paid: 9600 },
  { month: "Month 18", remaining: 13100, paid: 15700 },
  { month: "Month 24", remaining: 6800, paid: 22000 },
  { month: "Month 30", remaining: 0, paid: 28800 },
];

const avalancheTimeline = [
  { month: "Month 1", remaining: 28800, paid: 0 },
  { month: "Month 6", remaining: 23800, paid: 5000 },
  { month: "Month 12", remaining: 18000, paid: 10800 },
  { month: "Month 18", remaining: 11500, paid: 17300 },
  { month: "Month 24", remaining: 5200, paid: 23600 },
  { month: "Month 27", remaining: 0, paid: 28800 },
];

export function DebtAnalyzer() {
  const [debtToIncome, setDebtToIncome] = useState([32]);
  const [monthlyPayment, setMonthlyPayment] = useState([800]);

  const totalDebt = debts.reduce((sum, debt) => sum + debt.balance, 0);
  const totalMinPayment = debts.reduce((sum, debt) => sum + debt.minPayment, 0);
  const averageRate = debts.reduce((sum, debt) => sum + debt.rate * debt.balance, 0) / totalDebt;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-3xl text-primary">Debt Analyzer</h1>
        <p className="text-muted-foreground">Optimize your debt payoff strategy</p>
      </div>

      {/* Debt Summary */}
      <Card className="p-6 rounded-2xl shadow-md bg-gradient-to-br from-primary to-primary/80">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-white/90">
            <CreditCard className="w-5 h-5" />
            <h3>Total Debt Overview</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <p className="text-xs text-white/70">Total Debt</p>
              <p className="text-2xl text-white">${totalDebt.toLocaleString()}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-white/70">Avg. Interest Rate</p>
              <p className="text-2xl text-white">{averageRate.toFixed(2)}%</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-white/70">Min. Monthly Payment</p>
              <p className="text-2xl text-white">${totalMinPayment}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs text-white/70">Number of Debts</p>
              <p className="text-2xl text-white">{debts.length}</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Debt-to-Income Ratio */}
      <Card className="p-6 rounded-2xl shadow-md">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-primary">Debt-to-Income Ratio</h3>
            <div className="flex items-center gap-2">
              <span className={`text-2xl ${debtToIncome[0] <= 36 ? "text-accent" : "text-destructive"}`}>
                {debtToIncome[0]}%
              </span>
            </div>
          </div>
          <Slider
            value={debtToIncome}
            onValueChange={setDebtToIncome}
            max={100}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>0%</span>
            <span className="text-accent">Good (&lt;36%)</span>
            <span className="text-destructive">High (&gt;43%)</span>
            <span>100%</span>
          </div>
          <div className="p-4 rounded-2xl bg-muted/50">
            <p className="text-sm">
              {debtToIncome[0] <= 36 ? (
                <><span className="text-accent">✓ Healthy ratio!</span> You're managing your debt well relative to your income.</>
              ) : debtToIncome[0] <= 43 ? (
                <><span className="text-secondary">⚠ Moderate ratio.</span> Consider focusing on debt reduction.</>
              ) : (
                <><span className="text-destructive">⚠ High ratio.</span> Prioritize aggressive debt payoff strategies.</>
              )}
            </p>
          </div>
        </div>
      </Card>

      {/* Debt List */}
      <Card className="p-6 rounded-2xl shadow-md">
        <h3 className="mb-4 text-primary">Your Debts</h3>
        <div className="space-y-3">
          {debts.map((debt) => (
            <div
              key={debt.id}
              className="p-4 rounded-2xl bg-muted/30 space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm">{debt.name}</span>
                <span className="text-sm text-muted-foreground">{debt.rate}% APR</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">
                  Min. payment: ${debt.minPayment}
                </span>
                <span className="text-sm">${debt.balance.toLocaleString()}</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-accent h-2 rounded-full transition-all"
                  style={{ width: `${(debt.balance / totalDebt) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Payoff Strategies */}
      <Card className="p-6 rounded-2xl shadow-md">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-accent" />
          <h3 className="text-primary">AI Payoff Strategies</h3>
        </div>

        <Tabs defaultValue="snowball" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2 rounded-2xl">
            <TabsTrigger value="snowball" className="rounded-2xl">Debt Snowball</TabsTrigger>
            <TabsTrigger value="avalanche" className="rounded-2xl">Debt Avalanche</TabsTrigger>
          </TabsList>

          <TabsContent value="snowball" className="space-y-4">
            <div className="p-4 rounded-2xl bg-accent/10 border border-accent/20">
              <p className="text-sm">
                <span className="text-accent">Snowball Method:</span> Pay off smallest debts first
                for psychological wins and momentum.
              </p>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={snowballTimeline}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} angle={-15} textAnchor="end" height={60} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #E2E8F0',
                    borderRadius: '12px',
                    padding: '8px'
                  }}
                />
                <Line type="monotone" dataKey="remaining" stroke="#0B1F3F" strokeWidth={3} name="Remaining Debt" />
                <Line type="monotone" dataKey="paid" stroke="#10B981" strokeWidth={3} name="Paid Off" />
              </LineChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-muted/40">
                <p className="text-xs text-muted-foreground">Debt-Free In</p>
                <p className="text-xl text-primary">30 months</p>
              </div>
              <div className="p-4 rounded-2xl bg-muted/40">
                <p className="text-xs text-muted-foreground">Total Interest</p>
                <p className="text-xl text-primary">$4,256</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="avalanche" className="space-y-4">
            <div className="p-4 rounded-2xl bg-accent/10 border border-accent/20">
              <p className="text-sm">
                <span className="text-accent">Avalanche Method:</span> Pay off highest interest
                debts first to save the most money.
              </p>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={avalancheTimeline}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} angle={-15} textAnchor="end" height={60} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#ffffff',
                    border: '1px solid #E2E8F0',
                    borderRadius: '12px',
                    padding: '8px'
                  }}
                />
                <Line type="monotone" dataKey="remaining" stroke="#0B1F3F" strokeWidth={3} name="Remaining Debt" />
                <Line type="monotone" dataKey="paid" stroke="#10B981" strokeWidth={3} name="Paid Off" />
              </LineChart>
            </ResponsiveContainer>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-muted/40">
                <p className="text-xs text-muted-foreground">Debt-Free In</p>
                <p className="text-xl text-accent">27 months</p>
              </div>
              <div className="p-4 rounded-2xl bg-muted/40">
                <p className="text-xs text-muted-foreground">Total Interest</p>
                <p className="text-xl text-accent">$3,184</p>
              </div>
            </div>
            <div className="p-4 rounded-2xl bg-accent/10 border border-accent/20">
              <p className="text-sm text-accent">
                💡 Recommended: Save $1,072 in interest and pay off 3 months faster!
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </Card>

      {/* Payment Calculator */}
      <Card className="p-6 rounded-2xl shadow-md">
        <div className="flex items-center gap-2 mb-4">
          <Calculator className="w-5 h-5 text-primary" />
          <h3 className="text-primary">Monthly Payment Calculator</h3>
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Monthly Payment</span>
              <span className="text-xl text-primary">${monthlyPayment[0]}</span>
            </div>
            <Slider
              value={monthlyPayment}
              onValueChange={setMonthlyPayment}
              min={totalMinPayment}
              max={2000}
              step={50}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Min: ${totalMinPayment}</span>
              <span>Max: $2,000</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/10">
              <p className="text-xs text-muted-foreground">Time to Debt-Free</p>
              <p className="text-xl text-primary">
                {Math.ceil(totalDebt / monthlyPayment[0])} months
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/10">
              <p className="text-xs text-muted-foreground">Interest Saved</p>
              <p className="text-xl text-accent">
                ${Math.max(0, 5000 - (monthlyPayment[0] - totalMinPayment) * 10).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
