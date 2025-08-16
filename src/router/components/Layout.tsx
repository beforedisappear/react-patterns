import { Outlet } from "react-router";
import { Header } from "./Header";

export function Layout() {
  return (
    <div className="min-h-screen bg-gray-100">
      <Header />
      <div className="p-8">
        <Outlet />
      </div>
    </div>
  );
}
