import { Outlet } from "react-router";

interface LayoutProps {
  header: React.ReactNode;
}

export function Layout({ header }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-100">
      {header}
      <div className="p-8">
        <Outlet />
      </div>
    </div>
  );
}
