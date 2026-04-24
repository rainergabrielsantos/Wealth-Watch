import React, { useState } from "react";
import { useNavigate } from "react-router";
import { 
  TrendingUp, 
  ShieldCheck, 
  PieChart as PieChartIcon, 
  ArrowRight, 
  Lock, 
  Mail,
  Wallet,
  Activity,
  ChevronRight
} from "lucide-react";
import { Card } from "../components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { motion } from "motion/react";

export function LandingPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    navigate("/app");
  };

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white">
              <Wallet className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold text-primary tracking-tight">WealthWatch</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Features</a>
            <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">About</a>
            <button 
              onClick={() => document.getElementById('login-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-sm font-medium text-primary hover:text-accent transition-colors"
            >
              Sign In
            </button>
            <button 
              onClick={() => document.getElementById('login-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="rounded-full bg-primary px-5 py-2 text-sm font-medium text-white hover:bg-primary/90 transition-all"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex-1 text-center lg:text-left space-y-8"
            >
              <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-1.5 text-sm font-medium text-accent">
                <Activity className="h-4 w-4" />
                <span>New: AI Statement Advisor is here</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-primary leading-tight">
                Master Your Money. <br />
                <span className="text-accent">Build Your Future.</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl">
                The all-in-one platform for budgeting, debt management, and wealth tracking. 
                Get professional insights and automated tools to reach financial freedom.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 justify-center lg:justify-start">
                <button 
                  onClick={() => document.getElementById('login-section')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full sm:w-auto rounded-2xl bg-primary px-8 py-4 text-lg font-semibold text-white shadow-lg hover:bg-primary/90 hover:-translate-y-1 transition-all flex items-center justify-center gap-2"
                >
                  Start Building Wealth <ArrowRight className="h-5 w-5" />
                </button>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <ShieldCheck className="h-5 w-5 text-accent" />
                  <span>Bank-grade security & encryption</span>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex-1 relative w-full max-w-xl"
            >
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-accent/5 rounded-full blur-3xl"></div>
              <Card className="border-border shadow-2xl p-2 rounded-[2rem] overflow-hidden bg-white/50 backdrop-blur-sm">
                <div className="rounded-[1.5rem] bg-background p-6 space-y-6">
                  <div className="flex items-center justify-between border-b border-border pb-4">
                    <div className="space-y-1">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Estimated Savings</p>
                      <p className="text-3xl font-bold text-primary">$12,450.80</p>
                    </div>
                    <TrendingUp className="h-10 w-10 text-accent bg-accent/10 p-2 rounded-xl" />
                  </div>
                  <div className="space-y-4">
                    <div className="h-32 w-full bg-muted/30 rounded-xl flex items-end gap-1 px-4 pb-2">
                       {[40, 60, 35, 75, 50, 90, 65].map((h, i) => (
                         <div key={i} className="flex-1 bg-primary/20 rounded-t-sm" style={{ height: `${h}%` }}></div>
                       ))}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-muted/30 space-y-1">
                        <p className="text-xs text-muted-foreground">Monthly ROI</p>
                        <p className="text-lg font-bold text-primary">+8.4%</p>
                      </div>
                      <div className="p-4 rounded-2xl bg-muted/30 space-y-1">
                        <p className="text-xs text-muted-foreground">Debt Reduction</p>
                        <p className="text-lg font-bold text-accent">-$2,100</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-muted/30">
        <div className="container mx-auto px-6 text-center space-y-16">
          <div className="space-y-4 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-primary">Everything you need to grow</h2>
            <p className="text-muted-foreground text-lg">WealthWatch brings together all your financial tools into one seamless experience.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: "Intelligent Budgeting", 
                desc: "Automated categorization and real-time alerts help you stay on track without the manual effort.",
                icon: PieChartIcon,
                color: "bg-blue-500/10 text-blue-500"
              },
              { 
                title: "Debt Payoff Engine", 
                desc: "Strategize your debt repayment using Snowball or Avalanche methods tailored to your income.",
                icon: TrendingUp,
                color: "bg-accent/10 text-accent"
              },
              { 
                title: "Bank-Grade Security", 
                desc: "Your data is encrypted with the same standards used by major financial institutions.",
                icon: ShieldCheck,
                color: "bg-primary/10 text-primary"
              }
            ].map((f, i) => (
              <Card key={i} className="p-8 text-left border-none shadow-md hover:shadow-xl transition-all group">
                <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${f.color}`}>
                  <f.icon className="h-7 w-7" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-primary">{f.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{f.desc}</p>
                <div className="mt-6 flex items-center text-sm font-bold text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more <ChevronRight className="ml-1 h-4 w-4" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Auth Section */}
      <section id="login-section" className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-md mx-auto">
            <Card className="p-8 border-border shadow-2xl rounded-[2rem]">
              <div className="text-center mb-8 space-y-2">
                <h2 className="text-3xl font-bold text-primary">Welcome Back</h2>
                <p className="text-muted-foreground">Sign in to manage your wealth</p>
              </div>

              <Tabs defaultValue="login" className="space-y-6">
                <TabsList className="grid w-full grid-cols-2 rounded-2xl p-1 bg-muted">
                  <TabsTrigger value="login" className="rounded-xl py-2">Sign In</TabsTrigger>
                  <TabsTrigger value="register" className="rounded-xl py-2">Create Account</TabsTrigger>
                </TabsList>

                <TabsContent value="login" className="space-y-4">
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-primary ml-1">Email Address</label>
                      <div className="relative">
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <input 
                          type="email" 
                          placeholder="name@example.com"
                          className="w-full bg-muted/50 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-accent outline-none transition-all"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center px-1">
                        <label className="text-sm font-medium text-primary">Password</label>
                        <a href="#" className="text-xs text-accent hover:underline">Forgot?</a>
                      </div>
                      <div className="relative">
                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <input 
                          type="password" 
                          placeholder="••••••••"
                          className="w-full bg-muted/50 border-none rounded-2xl py-4 pl-12 pr-4 focus:ring-2 focus:ring-accent outline-none transition-all"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                      </div>
                    </div>
                    <button 
                      type="submit"
                      className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-primary/90 active:scale-[0.98] transition-all"
                    >
                      Sign In
                    </button>
                  </form>
                  <div className="relative py-4">
                    <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border"></div></div>
                    <div className="relative flex justify-center text-xs uppercase"><span className="bg-white px-2 text-muted-foreground">Or continue with</span></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <button className="flex items-center justify-center gap-2 border border-border py-3 rounded-2xl hover:bg-muted/50 transition-all font-medium text-sm">
                      Google
                    </button>
                    <button className="flex items-center justify-center gap-2 border border-border py-3 rounded-2xl hover:bg-muted/50 transition-all font-medium text-sm">
                      Apple
                    </button>
                  </div>
                </TabsContent>

                <TabsContent value="register">
                  <div className="text-center py-8 space-y-4">
                    <p className="text-muted-foreground">Registration is simplified for this demo. <br />Try the sign-in tab!</p>
                  </div>
                </TabsContent>
              </Tabs>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-border bg-background">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2 opacity-50 grayscale">
            <Wallet className="h-6 w-6" />
            <span className="text-xl font-bold text-primary tracking-tight">WealthWatch</span>
          </div>
          <div className="flex gap-8 text-sm font-medium text-muted-foreground">
            <a href="#" className="hover:text-primary">Privacy</a>
            <a href="#" className="hover:text-primary">Terms</a>
            <a href="#" className="hover:text-primary">Support</a>
          </div>
          <p className="text-sm text-muted-foreground">© 2026 WealthWatch. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
