import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { BudgetCreator } from "./pages/BudgetCreator";
import { DebtAnalyzer } from "./pages/DebtAnalyzer";
import { StatementAdvisor } from "./pages/StatementAdvisor";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Dashboard },
      { path: "budget", Component: BudgetCreator },
      { path: "debt", Component: DebtAnalyzer },
      { path: "advice", Component: StatementAdvisor },
    ],
  },
]);
