import { Header } from "./header";
import { Outlet } from "react-router-dom";

export const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow w-full mx-auto p-8 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
};
