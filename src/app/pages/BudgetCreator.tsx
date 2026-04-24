import { useState } from "react";
import { useNavigate } from "react-router";
import { useBudget } from "../context/BudgetContext";
import { Card } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Button } from "../components/ui/button";
import { Sparkles, ArrowRight, ArrowLeft, Check } from "lucide-react";

const steps = [
  { id: 1, title: "Income", description: "Tell us about your income" },
  { id: 2, title: "Fixed Expenses", description: "Your regular monthly bills" },
  { id: 3, title: "Goals", description: "What are you saving for?" },
  { id: 4, title: "Review", description: "AI-generated budget" },
];

export function BudgetCreator() {
  const navigate = useNavigate();
  const { saveBudget } = useBudget();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    monthlyIncome: "3500",
    rent: "1200",
    utilities: "150",
    insurance: "200",
    savingsGoal: "500",
    emergencyFund: "250",
  });

  const aiRecommendations = {
    housing: parseFloat(formData.rent) || 1200,
    utilities: parseFloat(formData.utilities) || 200,
    food: 500, // AI suggests based on standard cost of living
    transport: 350,
    entertainment: 200,
    savings: parseFloat(formData.savingsGoal) || 500,
    emergency: parseFloat(formData.emergencyFund) || 250,
  };

  const totalRecommended = Object.values(aiRecommendations).reduce((a, b) => a + b, 0);

  const handleNext = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else if (currentStep === steps.length) {
      // Apply budget
      saveBudget({
        income: parseFloat(formData.monthlyIncome) || 3500,
        categories: [
          { id: "housing", name: "Housing & Rent", amount: aiRecommendations.housing },
          { id: "utilities", name: "Utilities", amount: aiRecommendations.utilities },
          { id: "food", name: "Groceries & Food", amount: aiRecommendations.food },
          { id: "transport", name: "Transportation", amount: aiRecommendations.transport },
          { id: "entertainment", name: "Entertainment", amount: aiRecommendations.entertainment },
          { id: "savings", name: "Savings Goals", amount: aiRecommendations.savings },
          { id: "emergency", name: "Emergency Fund", amount: aiRecommendations.emergency },
        ]
      });
      navigate("/app/budget", { replace: true });
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div className="p-6 space-y-6 pb-24">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-3xl text-primary">AI Budget Creator</h1>
        <p className="text-muted-foreground">Let AI help you build a smart budget</p>
      </div>

      {/* Progress Steps */}
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1">
            <div className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  currentStep >= step.id
                    ? "bg-accent text-white"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {currentStep > step.id ? <Check className="w-5 h-5" /> : step.id}
              </div>
              <span className="text-xs mt-2 text-center text-muted-foreground hidden sm:block">
                {step.title}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`h-0.5 flex-1 mx-2 transition-all ${
                  currentStep > step.id ? "bg-accent" : "bg-muted"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step Content */}
      <Card className="p-6 rounded-2xl shadow-md min-h-[400px]">
        {currentStep === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div className="space-y-2">
              <h3 className="text-primary">Your Monthly Income</h3>
              <p className="text-sm text-muted-foreground">
                Enter your total monthly income after taxes
              </p>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="income">Monthly Income ($)</Label>
                <Input
                  id="income"
                  type="number"
                  placeholder="3500"
                  value={formData.monthlyIncome}
                  onChange={(e) => handleInputChange("monthlyIncome", e.target.value)}
                  className="rounded-2xl h-12"
                />
              </div>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div className="space-y-2">
              <h3 className="text-primary">Fixed Monthly Expenses</h3>
              <p className="text-sm text-muted-foreground">
                Enter your recurring monthly bills
              </p>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="rent">Rent/Mortgage ($)</Label>
                <Input
                  id="rent"
                  type="number"
                  placeholder="1200"
                  value={formData.rent}
                  onChange={(e) => handleInputChange("rent", e.target.value)}
                  className="rounded-2xl h-12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="utilities">Utilities ($)</Label>
                <Input
                  id="utilities"
                  type="number"
                  placeholder="150"
                  value={formData.utilities}
                  onChange={(e) => handleInputChange("utilities", e.target.value)}
                  className="rounded-2xl h-12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="insurance">Insurance ($)</Label>
                <Input
                  id="insurance"
                  type="number"
                  placeholder="200"
                  value={formData.insurance}
                  onChange={(e) => handleInputChange("insurance", e.target.value)}
                  className="rounded-2xl h-12"
                />
              </div>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div className="space-y-2">
              <h3 className="text-primary">Your Financial Goals</h3>
              <p className="text-sm text-muted-foreground">
                What are you saving for?
              </p>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="savings">Monthly Savings Goal ($)</Label>
                <Input
                  id="savings"
                  type="number"
                  placeholder="500"
                  value={formData.savingsGoal}
                  onChange={(e) => handleInputChange("savingsGoal", e.target.value)}
                  className="rounded-2xl h-12"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="emergency">Emergency Fund Contribution ($)</Label>
                <Input
                  id="emergency"
                  type="number"
                  placeholder="250"
                  value={formData.emergencyFund}
                  onChange={(e) => handleInputChange("emergencyFund", e.target.value)}
                  className="rounded-2xl h-12"
                />
              </div>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-accent" />
              <h3 className="text-primary">AI-Recommended Budget</h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Based on your input, here's your personalized budget plan
            </p>
            
            <div className="space-y-3">
              {Object.entries(aiRecommendations).map(([category, amount]) => (
                <div
                  key={category}
                  className="flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-muted/40 to-muted/20"
                >
                  <span className="capitalize">{category.replace(/([A-Z])/g, " $1").trim()}</span>
                  <span className="text-accent">${amount}</span>
                </div>
              ))}
              <div className="flex items-center justify-between p-4 rounded-2xl bg-primary text-white">
                <span>Total Monthly Budget</span>
                <span className="text-xl">${totalRecommended}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-accent/10 border border-accent/20">
              <p className="text-sm text-foreground">
                <span className="text-accent">💡 AI Insight:</span> You're allocating {Math.round(((aiRecommendations.savings + aiRecommendations.emergency) / parseFloat(formData.monthlyIncome)) * 100)}% of your
                income to savings - that's excellent! Consider automating transfers to make saving
                effortless.
              </p>
            </div>
          </div>
        )}
      </Card>

      {/* Navigation Buttons */}
      <div className="flex gap-3">
        {currentStep > 1 && (
          <Button
            onClick={handleBack}
            variant="outline"
            className="flex-1 rounded-2xl h-12"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        )}
        <Button
          onClick={handleNext}
          className="flex-1 rounded-2xl h-12 bg-accent hover:bg-accent/90"
        >
          {currentStep === steps.length ? (
            <>
              <Check className="w-4 h-4 mr-2" />
              Apply Budget
            </>
          ) : (
            <>
              Next
              <ArrowRight className="w-4 h-4 ml-2" />
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
