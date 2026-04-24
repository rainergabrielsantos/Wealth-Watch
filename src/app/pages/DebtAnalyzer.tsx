import { useState, useMemo } from "react";
import { Card } from "../components/ui/card";
import { Slider } from "../components/ui/slider";
import { Button } from "../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { TrendingDown, Calculator, Sparkles, CreditCard, Plus, Trash2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { Debt, calculatePayoffTimeline } from "../utils/debtCalculator";

const initialDebts: Debt[] = [
  { id: 1, name: "Credit Card 1", balance: 5200, rate: 18.99, minPayment: 125 },
  { id: 2, name: "Credit Card 2", balance: 3100, rate: 21.5, minPayment: 85 },
  { id: 3, name: "Student Loan", balance: 12000, rate: 4.5, minPayment: 150 },
  { id: 4, name: "Car Loan", balance: 8500, rate: 6.2, minPayment: 280 },
];

export function DebtAnalyzer() {
  const [debts, setDebts] = useState<Debt[]>(initialDebts);
  const [debtToIncome, setDebtToIncome] = useState([32]);
  const [monthlyPayment, setMonthlyPayment] = useState([800]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  // New Debt Form State
  const [newDebt, setNewDebt] = useState<Partial<Debt>>({
    name: "",
    balance: 0,
    rate: 0,
    minPayment: 0,
  });

  const totalDebt = debts.reduce((sum, debt) => sum + debt.balance, 0);
  const totalMinPayment = debts.reduce((sum, debt) => sum + debt.minPayment, 0);
  const averageRate = totalDebt > 0 ? debts.reduce((sum, debt) => sum + debt.rate * debt.balance, 0) / totalDebt : 0;

  // Ensure monthly payment is at least the total minimum payment
  const effectiveMonthlyPayment = Math.max(monthlyPayment[0], totalMinPayment);

  const snowball = useMemo(() => calculatePayoffTimeline(debts, effectiveMonthlyPayment, 'snowball'), [debts, effectiveMonthlyPayment]);
  const avalanche = useMemo(() => calculatePayoffTimeline(debts, effectiveMonthlyPayment, 'avalanche'), [debts, effectiveMonthlyPayment]);

  const handleAddDebt = () => {
    if (newDebt.name && newDebt.balance && newDebt.rate && newDebt.minPayment) {
      setDebts([...debts, { ...newDebt, id: Date.now() } as Debt]);
      setNewDebt({ name: "", balance: 0, rate: 0, minPayment: 0 });
      setIsDialogOpen(false);
      // Auto-adjust monthly payment slider if total min payment exceeds current setting
      if (totalMinPayment + Number(newDebt.minPayment) > monthlyPayment[0]) {
        setMonthlyPayment([totalMinPayment + Number(newDebt.minPayment)]);
      }
    }
  };

  const removeDebt = (id: number) => {
    setDebts(debts.filter(d => d.id !== id));
  };

  return (
    <div className="p-6 space-y-6 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl text-primary">Debt Analyzer</h1>
          <p className="text-muted-foreground">Optimize your debt payoff strategy</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="rounded-2xl bg-accent hover:bg-accent/90">
              <Plus className="w-4 h-4 mr-2" /> Add Debt
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-2xl sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Add New Debt</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="name" className="text-right">Name</Label>
                <Input
                  id="name"
                  value={newDebt.name}
                  onChange={(e) => setNewDebt({ ...newDebt, name: e.target.value })}
                  className="col-span-3 rounded-2xl"
                  placeholder="e.g. Chase Sapphire"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="balance" className="text-right">Balance</Label>
                <Input
                  id="balance"
                  type="number"
                  value={newDebt.balance || ""}
                  onChange={(e) => setNewDebt({ ...newDebt, balance: Number(e.target.value) })}
                  className="col-span-3 rounded-2xl"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="rate" className="text-right">APR (%)</Label>
                <Input
                  id="rate"
                  type="number"
                  value={newDebt.rate || ""}
                  onChange={(e) => setNewDebt({ ...newDebt, rate: Number(e.target.value) })}
                  className="col-span-3 rounded-2xl"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="minPayment" className="text-right">Min Pay</Label>
                <Input
                  id="minPayment"
                  type="number"
                  value={newDebt.minPayment || ""}
                  onChange={(e) => setNewDebt({ ...newDebt, minPayment: Number(e.target.value) })}
                  className="col-span-3 rounded-2xl"
                />
              </div>
            </div>
            <div className="flex justify-end">
              <Button onClick={handleAddDebt} className="rounded-2xl bg-primary">Save Debt</Button>
            </div>
          </DialogContent>
        </Dialog>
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

      {/* Debt List */}
      <Card className="p-6 rounded-2xl shadow-md">
        <h3 className="mb-4 text-primary">Your Debts</h3>
        <div className="space-y-3">
          {debts.length === 0 ? (
             <p className="text-sm text-muted-foreground">No debts added yet.</p>
          ) : (
            debts.map((debt) => (
              <div
                key={debt.id}
                className="p-4 rounded-2xl bg-muted/30 space-y-2 relative group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">{debt.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">{debt.rate}% APR</span>
                    <button onClick={() => removeDebt(debt.id)} className="text-destructive opacity-0 group-hover:opacity-100 transition-opacity">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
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
                    style={{ width: `${(debt.balance / (totalDebt || 1)) * 100}%` }}
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </Card>

      {/* Payment Calculator */}
      <Card className="p-6 rounded-2xl shadow-md">
        <div className="flex items-center gap-2 mb-4">
          <Calculator className="w-5 h-5 text-primary" />
          <h3 className="text-primary">Monthly Payment Target</h3>
        </div>
        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Monthly Payment</span>
              <span className="text-xl text-primary">${effectiveMonthlyPayment}</span>
            </div>
            <Slider
              value={monthlyPayment}
              onValueChange={setMonthlyPayment}
              min={totalMinPayment}
              max={Math.max(2000, totalMinPayment * 3)}
              step={50}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Min: ${totalMinPayment}</span>
              <span>Max: ${Math.max(2000, totalMinPayment * 3)}</span>
            </div>
          </div>
          {totalMinPayment > monthlyPayment[0] && (
            <p className="text-xs text-destructive">Slider automatically adjusted to meet minimum payments.</p>
          )}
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
            {snowball.timeline.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={snowball.timeline}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} angle={-15} textAnchor="end" height={60} />
                  <YAxis tick={{ fontSize: 11 }} width={50} />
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
            ) : (
              <div className="h-[250px] flex items-center justify-center text-muted-foreground text-sm">No debts to display</div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-muted/40">
                <p className="text-xs text-muted-foreground">Debt-Free In</p>
                <p className="text-xl text-primary">{snowball.months} months</p>
              </div>
              <div className="p-4 rounded-2xl bg-muted/40">
                <p className="text-xs text-muted-foreground">Total Interest</p>
                <p className="text-xl text-primary">${snowball.totalInterest.toLocaleString()}</p>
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
            {avalanche.timeline.length > 0 ? (
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={avalanche.timeline}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="month" tick={{ fontSize: 11 }} angle={-15} textAnchor="end" height={60} />
                  <YAxis tick={{ fontSize: 11 }} width={50} />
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
            ) : (
              <div className="h-[250px] flex items-center justify-center text-muted-foreground text-sm">No debts to display</div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-muted/40">
                <p className="text-xs text-muted-foreground">Debt-Free In</p>
                <p className="text-xl text-accent">{avalanche.months} months</p>
              </div>
              <div className="p-4 rounded-2xl bg-muted/40">
                <p className="text-xs text-muted-foreground">Total Interest</p>
                <p className="text-xl text-accent">${avalanche.totalInterest.toLocaleString()}</p>
              </div>
            </div>
            {snowball.totalInterest > avalanche.totalInterest && (
               <div className="p-4 rounded-2xl bg-accent/10 border border-accent/20">
                 <p className="text-sm text-accent">
                   💡 Recommended: Save ${(snowball.totalInterest - avalanche.totalInterest).toLocaleString()} in interest and pay off {snowball.months - avalanche.months} months faster!
                 </p>
               </div>
            )}
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}

