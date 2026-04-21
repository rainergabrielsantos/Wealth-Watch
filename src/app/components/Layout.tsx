import { Outlet } from "react-router";
import { BottomNavigation } from "./BottomNavigation";

export function Layout() {
  return (
    <div className="min-h-screen bg-background flex flex-col max-w-md mx-auto">
      <main className="flex-1 pb-20 overflow-auto">
        <Outlet />
      </main>
      <BottomNavigation />
    </div>
  );
}
