import { Outlet } from "react-router-dom";
import { AppLayout } from "./app-layout";
import { Header } from "./header";

export function App() {
  return (
    <AppLayout>
      <Header />
      <main>
        <Outlet />
      </main>
    </AppLayout>
  );
}
