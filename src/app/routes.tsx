import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { BudgetHub } from "./pages/BudgetHub";
import { BudgetCreator } from "./pages/BudgetCreator";
import { DebtAnalyzer } from "./pages/DebtAnalyzer";
import { StatementAdvisor } from "./pages/StatementAdvisor";
import { LandingPage } from "./pages/LandingPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LandingPage,
  },
  {
    path: "/app",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "budget", Component: BudgetHub },
      { path: "budget/create", Component: BudgetCreator },
      { path: "debt", Component: DebtAnalyzer },
      { path: "advice", Component: StatementAdvisor },
    ],
  },
]);
