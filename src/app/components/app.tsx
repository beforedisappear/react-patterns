import { Outlet } from "react-router-dom";
import { Header } from "./header";

export function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <Header />
        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
}
