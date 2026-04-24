import { TrendingUp, TrendingDown, DollarSign, ShoppingCart, Utensils, Car, Home as HomeIcon, LineChart as LineChartIcon, PieChart as PieChartIcon } from "lucide-react";
import { Card } from "../components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line } from "recharts";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";

const healthScore = 78;

const netWorthData = [
  { month: "Jan", netWorth: 45000, assets: 60000, liabilities: 15000 },
  { month: "Feb", netWorth: 47200, assets: 61500, liabilities: 14300 },
  { month: "Mar", netWorth: 48500, assets: 62000, liabilities: 13500 },
  { month: "Apr", netWorth: 51000, assets: 64000, liabilities: 13000 },
  { month: "May", netWorth: 53500, assets: 66000, liabilities: 12500 },
  { month: "Jun", netWorth: 56200, assets: 68000, liabilities: 11800 },
];

const spendingData = [
  { category: "Housing", spent: 1200, budget: 1500 },
  { category: "Food", spent: 580, budget: 500 },
  { category: "Transport", spent: 320, budget: 400 },
  { category: "Shopping", spent: 450, budget: 300 },
  { category: "Utilities", spent: 180, budget: 200 },
];

const breakdownData = [
  { name: "Needs (50%)", value: 1700, color: "#10B981" },
  { name: "Wants (30%)", value: 1030, color: "#F59E0B" },
  { name: "Savings (20%)", value: 500, color: "#3B82F6" },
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

  return (
    <div className="p-6 space-y-6 pb-24">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-3xl text-primary">WealthWatch</h1>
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
                You're doing great! Keep up the momentum with your savings goals. Your net worth grew by 4.8% this month.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* Net Worth & Analytics Tabs */}
      <Card className="p-6 rounded-2xl shadow-md">
        <Tabs defaultValue="networth" className="space-y-4">
          <TabsList className="grid w-full grid-cols-2 rounded-2xl">
            <TabsTrigger value="networth" className="rounded-2xl">
              <LineChartIcon className="w-4 h-4 mr-2" /> Net Worth
            </TabsTrigger>
            <TabsTrigger value="breakdown" className="rounded-2xl">
              <PieChartIcon className="w-4 h-4 mr-2" /> 50/30/20 Rule
            </TabsTrigger>
          </TabsList>

          <TabsContent value="networth" className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-xs text-muted-foreground">Total Net Worth</p>
                <p className="text-2xl text-primary font-medium">$56,200</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground">6-Month Growth</p>
                <p className="text-sm text-accent font-medium">+24.8%</p>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={netWorthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} width={55} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#ffffff', 
                    border: '1px solid #E2E8F0',
                    borderRadius: '12px',
                    padding: '8px'
                  }}
                  formatter={(value: number) => `$${value.toLocaleString()}`}
                />
                <Legend />
                <Line type="monotone" dataKey="netWorth" name="Net Worth" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="assets" name="Assets" stroke="#3B82F6" strokeWidth={2} strokeDasharray="5 5" />
                <Line type="monotone" dataKey="liabilities" name="Liabilities" stroke="#EF4444" strokeWidth={2} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </TabsContent>

          <TabsContent value="breakdown" className="space-y-4">
            <div className="text-sm text-muted-foreground mb-4">
              Analyzing your spending against the recommended 50% Needs, 30% Wants, 20% Savings rule.
            </div>
            <div className="flex items-center justify-center h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={breakdownData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {breakdownData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => `$${value}`} />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4 text-center">
              <div className="p-2 rounded-xl bg-muted/30">
                <p className="text-xs text-muted-foreground">Needs</p>
                <p className="text-sm text-accent font-medium">52%</p>
              </div>
              <div className="p-2 rounded-xl bg-muted/30">
                <p className="text-xs text-muted-foreground">Wants</p>
                <p className="text-sm text-yellow-600 font-medium">32%</p>
              </div>
              <div className="p-2 rounded-xl bg-muted/30">
                <p className="text-xs text-muted-foreground">Savings</p>
                <p className="text-sm text-blue-500 font-medium">16%</p>
              </div>
            </div>
            <div className="p-3 bg-muted/30 rounded-xl mt-2">
              <p className="text-xs text-foreground">💡 You're slightly under on savings (16% vs 20%). Try reducing Wants by $150 to hit your goal!</p>
            </div>
          </TabsContent>
        </Tabs>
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
