export interface Debt {
  id: number;
  name: string;
  balance: number;
  rate: number;
  minPayment: number;
}

export interface TimelineData {
  month: string;
  remaining: number;
  paid: number;
}

export function calculatePayoffTimeline(
  debts: Debt[],
  monthlyBudget: number,
  strategy: 'snowball' | 'avalanche'
): { timeline: TimelineData[], totalInterest: number, months: number } {
  if (debts.length === 0) return { timeline: [], totalInterest: 0, months: 0 };

  // Clone debts so we can mutate them
  let currentDebts = debts.map(d => ({ ...d }));
  
  let totalPaid = 0;
  let totalInterestPaid = 0;
  let months = 0;
  let initialTotalBalance = currentDebts.reduce((sum, d) => sum + d.balance, 0);
  
  const timeline: TimelineData[] = [{
    month: "Month 0",
    remaining: initialTotalBalance,
    paid: 0
  }];

  while (currentDebts.length > 0 && months < 360) { // Safety limit 30 years
    months++;
    
    // Calculate interest for this month for all debts
    currentDebts.forEach(d => {
      const monthlyInterest = (d.balance * (d.rate / 100)) / 12;
      d.balance += monthlyInterest;
      totalInterestPaid += monthlyInterest;
    });

    let budgetRemaining = monthlyBudget;
    
    // Minimum payments first
    currentDebts.forEach(d => {
      const payment = Math.min(d.minPayment, d.balance);
      d.balance -= payment;
      budgetRemaining -= payment;
      totalPaid += payment;
    });

    // If budgetRemaining is negative, user can't even afford minimums (should handle UI side ideally)
    if (budgetRemaining < 0) {
      budgetRemaining = 0;
    }

    // If there's extra budget, apply it based on strategy
    if (budgetRemaining > 0) {
      if (strategy === 'snowball') {
        currentDebts.sort((a, b) => a.balance - b.balance);
      } else {
        currentDebts.sort((a, b) => b.rate - a.rate);
      }
      
      for (const d of currentDebts) {
        if (budgetRemaining <= 0) break;
        if (d.balance > 0) {
          const payment = Math.min(budgetRemaining, d.balance);
          d.balance -= payment;
          budgetRemaining -= payment;
          totalPaid += payment;
        }
      }
    }

    // Remove paid off debts
    currentDebts = currentDebts.filter(d => d.balance > 0.01);
    
    const remainingBalance = currentDebts.reduce((sum, d) => sum + d.balance, 0);
    
    // Sample every few months or last month to keep chart clean
    if (months % 6 === 0 || currentDebts.length === 0) {
      timeline.push({
        month: `Month ${months}`,
        remaining: Math.round(remainingBalance),
        paid: Math.round(totalPaid)
      });
    }
  }

  // Ensure last month is captured if not already
  if (timeline.length > 0 && timeline[timeline.length - 1].remaining > 0 && currentDebts.length === 0) {
     timeline.push({
        month: `Month ${months}`,
        remaining: 0,
        paid: Math.round(totalPaid)
      });
  }

  return { timeline, totalInterest: Math.round(totalInterestPaid), months };
}
