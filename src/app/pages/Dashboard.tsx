import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Utensils, Car, Home as HomeIcon } from "lucide-react";
import { Card } from "../components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

const healthScore = 78;

const spendingData = [
  { category: "Housing", spent: 1200, budget: 1500 },
  { category: "Food", spent: 580, budget: 500 },
  { category: "Transport", spent: 320, budget: 400 },
  { category: "Shopping", spent: 450, budget: 300 },
  { category: "Utilities", spent: 180, budget: 200 },
];

const recentActivity = [
  { id: 1, name: "Whole Foods", amount: -68.42, category: "Food", date: "Today", icon: Utensils, color: "#10B981" },
  { id: 2, name: "Shell Gas Station", amount: -45.00, category: "Transport", date: "Today", icon: Car, color: "#64748B" },
  { id: 3, name: "Amazon", amount: -124.99, category: "Shopping", date: "Yesterday", icon: ShoppingCart, color: "#0B1F3F" },
  { id: 4, name: "Salary Deposit", amount: 3200.00, category: "Income", date: "Apr 1", icon: DollarSign, color: "#10B981" },
  { id: 5, name: "Rent Payment", amount: -1200.00, category: "Housing", date: "Apr 1", icon: HomeIcon, color: "#64748B" },
];

export function Dashboard() {
  const healthData = [
    { name: "Score", value: healthScore },
    { name: "Remaining", value: 100 - healthScore },
  ];

  const COLORS = ["#10B981", "#E2E8F0"];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-3xl text-primary">WealthGuard</h1>
        <p className="text-muted-foreground">Your financial overview</p>
      </div>

      {/* Financial Health Score */}
      <Card className="p-6 rounded-2xl shadow-md bg-gradient-to-br from-primary to-primary/80">
        <div className="space-y-4">
          <h2 className="text-white/90">Financial Health Score</h2>
          <div className="flex items-center justify-between">
            <div className="relative w-40 h-40">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={healthData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    startAngle={90}
                    endAngle={-270}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {healthData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? "#10B981" : "rgba(255,255,255,0.2)"} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-4xl text-white">{healthScore}</div>
                  <div className="text-xs text-white/70">/ 100</div>
                </div>
              </div>
            </div>
            <div className="flex-1 ml-6 space-y-2 text-white">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-accent" />
                <span className="text-sm">Good standing</span>
              </div>
              <p className="text-xs text-white/80">
                You're doing great! Keep up the momentum with your savings goals.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Spending vs Budget */}
      <Card className="p-6 rounded-2xl shadow-md">
        <h3 className="mb-4 text-primary">Monthly Spending vs Budget</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={spendingData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
            <XAxis dataKey="category" tick={{ fontSize: 12 }} angle={-15} textAnchor="end" height={60} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#ffffff', 
                border: '1px solid #E2E8F0',
                borderRadius: '12px',
                padding: '8px'
              }}
            />
            <Legend />
            <Bar dataKey="spent" fill="#0B1F3F" name="Spent" radius={[8, 8, 0, 0]} />
            <Bar dataKey="budget" fill="#10B981" name="Budget" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Recent Activity */}
      <Card className="p-6 rounded-2xl shadow-md">
        <h3 className="mb-4 text-primary">Recent Activity</h3>
        <div className="space-y-3">
          {recentActivity.map((activity) => {
            const Icon = activity.icon;
            const isPositive = activity.amount > 0;
            
            return (
              <div
                key={activity.id}
                className="flex items-center justify-between p-4 rounded-2xl bg-muted/30 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: `${activity.color}15` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: activity.color }} />
                  </div>
                  <div>
                    <div className="text-sm text-foreground">{activity.name}</div>
                    <div className="text-xs text-muted-foreground">{activity.date}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-sm ${isPositive ? "text-accent" : "text-foreground"}`}>
                    {isPositive ? "+" : ""}${Math.abs(activity.amount).toFixed(2)}
                  </span>
                  {isPositive ? (
                    <TrendingUp className="w-4 h-4 text-accent" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-muted-foreground" />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
