import { Outlet } from "react-router-dom";
import { Header } from "./header";
import { InitStores } from "./init-stores";

export const Layout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow w-full mx-auto p-8 bg-gray-100">
        <Outlet />
        <InitStores />
      </main>
    </div>
  );
};
