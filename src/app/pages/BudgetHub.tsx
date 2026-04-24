import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useBudget } from "../context/BudgetContext";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { Target, AlertTriangle, RefreshCcw, Save } from "lucide-react";

export function BudgetHub() {
  const { budget, hasBudget, updateCategory, clearBudget } = useBudget();
  const navigate = useNavigate();

  // Local state for editing amounts to avoid lag/jumping while typing
  const [editValues, setEditValues] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!hasBudget) {
      navigate("/app/budget/create", { replace: true });
    } else if (budget) {
      const initialValues: Record<string, string> = {};
      budget.categories.forEach(c => {
        initialValues[c.id] = c.amount.toString();
      });
      setEditValues(initialValues);
    }
  }, [hasBudget, navigate, budget]);

  if (!budget) return null; // Wait for redirect

  const totalAllocated = budget.categories.reduce((sum, cat) => sum + cat.amount, 0);
  const income = budget.income;
  const remaining = income - totalAllocated;
  const allocatedPercent = (totalAllocated / income) * 100;

  const isOverBudget = remaining < 0;

  const handleValueChange = (id: string, value: string) => {
    setEditValues(prev => ({ ...prev, [id]: value }));
  };

  const handleSaveCategory = (id: string) => {
    const val = parseFloat(editValues[id]);
    if (!isNaN(val) && val >= 0) {
      updateCategory(id, val);
    }
  };

  const handleReset = () => {
    clearBudget();
    navigate("/app/budget/create");
  };

  return (
    <div className="p-6 space-y-6 pb-24">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl text-primary flex items-center gap-2">
            <Target className="w-8 h-8 text-accent" /> Budget Hub
          </h1>
          <p className="text-muted-foreground">Manage your monthly allocations</p>
        </div>
        <Button variant="outline" onClick={handleReset} className="rounded-2xl">
          <RefreshCcw className="w-4 h-4 mr-2" /> Start Over
        </Button>
      </div>

      {/* Income Summary */}
      <Card className="p-6 rounded-2xl shadow-md bg-gradient-to-br from-primary to-primary/80">
        <div className="space-y-4">
          <div className="flex justify-between items-end text-white/90">
            <div>
              <p className="text-sm text-white/70">Total Monthly Income</p>
              <p className="text-3xl font-medium">${income.toLocaleString()}</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-white/70">Left to Allocate</p>
              <p className={`text-2xl font-medium ${isOverBudget ? "text-destructive" : "text-white"}`}>
                ${remaining.toLocaleString()}
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-xs text-white/70">
              <span>Allocated: ${totalAllocated.toLocaleString()}</span>
              <span>{Math.min(100, Math.max(0, allocatedPercent)).toFixed(1)}%</span>
            </div>
            <Progress 
              value={Math.min(100, allocatedPercent)} 
              className={`h-2 ${isOverBudget ? "[&>div]:bg-destructive" : "[&>div]:bg-accent"}`} 
            />
          </div>

          {isOverBudget && (
            <div className="flex items-center gap-2 text-destructive-foreground bg-destructive/20 p-2 rounded-lg text-sm mt-2">
              <AlertTriangle className="w-4 h-4" />
              <span>You are over budget! Adjust your categories below.</span>
            </div>
          )}
        </div>
      </Card>

      {/* Categories Editor */}
      <Card className="p-6 rounded-2xl shadow-md">
        <h3 className="mb-4 text-primary">Your Categories</h3>
        <p className="text-sm text-muted-foreground mb-6">
          Adjust the amounts below to fit your current lifestyle. Changes save when you click the save icon.
        </p>
        
        <div className="space-y-4">
          {budget.categories.map((category) => (
            <div key={category.id} className="flex items-center gap-4 p-3 rounded-2xl bg-muted/30">
              <div className="flex-1">
                <span className="font-medium text-sm">{category.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-muted-foreground text-sm">$</span>
                <Input
                  type="number"
                  value={editValues[category.id] || ""}
                  onChange={(e) => handleValueChange(category.id, e.target.value)}
                  className="w-24 text-right rounded-xl h-9"
                />
                <Button 
                  size="icon" 
                  variant="ghost" 
                  className="h-9 w-9 text-accent hover:text-accent/80 hover:bg-accent/10"
                  onClick={() => handleSaveCategory(category.id)}
                  disabled={parseFloat(editValues[category.id]) === category.amount}
                >
                  <Save className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
