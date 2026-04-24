import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type BudgetCategory = {
  id: string;
  name: string;
  amount: number;
};

export type BudgetProfile = {
  income: number;
  categories: BudgetCategory[];
};

type BudgetContextType = {
  budget: BudgetProfile | null;
  hasBudget: boolean;
  saveBudget: (newBudget: BudgetProfile) => void;
  updateCategory: (id: string, newAmount: number) => void;
  clearBudget: () => void;
};

const BudgetContext = createContext<BudgetContextType | undefined>(undefined);

export function BudgetProvider({ children }: { children: ReactNode }) {
  const [budget, setBudget] = useState<BudgetProfile | null>(() => {
    const saved = localStorage.getItem("wealthwatch_budget");
    return saved ? JSON.parse(saved) : null;
  });

  useEffect(() => {
    if (budget) {
      localStorage.setItem("wealthwatch_budget", JSON.stringify(budget));
    } else {
      localStorage.removeItem("wealthwatch_budget");
    }
  }, [budget]);

  const saveBudget = (newBudget: BudgetProfile) => {
    setBudget(newBudget);
  };

  const updateCategory = (id: string, newAmount: number) => {
    if (!budget) return;
    setBudget({
      ...budget,
      categories: budget.categories.map((c) =>
        c.id === id ? { ...c, amount: newAmount } : c
      ),
    });
  };

  const clearBudget = () => {
    setBudget(null);
  };

  return (
    <BudgetContext.Provider
      value={{
        budget,
        hasBudget: !!budget,
        saveBudget,
        updateCategory,
        clearBudget,
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
}

export function useBudget() {
  const context = useContext(BudgetContext);
  if (context === undefined) {
    throw new Error("useBudget must be used within a BudgetProvider");
  }
  return context;
}
