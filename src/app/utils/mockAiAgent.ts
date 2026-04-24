// This is a mock AI Agent service.
// In a real Vercel production app, this logic would live in an /api route (e.g., /api/ai-advisor.ts)
// using @google/genai or openai SDKs to keep the API key secure.

export interface CreditCardProfile {
  name: string;
  balance: number;
  limit: number;
  apr: number;
}

export async function getCreditCardOptimizationAdvice(cards: CreditCardProfile[]): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Simulate an AI response based on the input data
      if (cards.length === 0) {
        resolve("You currently have no credit cards listed. Keep up the great work!");
        return;
      }
      
      const highestUtilization = cards.reduce((prev, current) => 
        (current.balance / current.limit) > (prev.balance / prev.limit) ? current : prev
      );

      const highUtilRate = Math.round((highestUtilization.balance / highestUtilization.limit) * 100);

      if (highUtilRate > 30) {
        resolve(`Based on my analysis of your credit profile, your **${highestUtilization.name}** has a utilization rate of ${highUtilRate}%, which is negatively impacting your credit score. I recommend prioritizing payments on this card. By reallocating $150 from your "Wants" budget, you can get this under the recommended 30% utilization threshold in 3 months.`);
      } else {
        resolve(`Your overall credit utilization is excellent! All cards are under 30%. I recommend setting up auto-pay for the statement balances to avoid any interest charges.`);
      }
    }, 1500); // Simulate network latency
  });
}

export async function getLoanBudgetPlan(goal: string, income: number, savings: number): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Here is a step-by-step AI generated plan for your goal: "${goal}".\n\nBased on your monthly income of $${income.toLocaleString()} and current savings of $${savings.toLocaleString()}:\n\n1. **Save Aggressively**: Automate 15% of your income directly into a high-yield savings account.\n2. **Timeline**: In 14 months, you will have the down payment needed for this purchase.\n3. **Loan Scenario**: Assuming a 6.5% interest rate, your monthly payment will be approximately $420, which safely fits within your current 50/30/20 budget constraints.\n\n*Would you like me to adjust the timeline or simulate a different interest rate?*`);
    }, 2000);
  });
}
