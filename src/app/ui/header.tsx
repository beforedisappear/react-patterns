import { Link, useLocation } from "react-router-dom";
import { ROOT_ROUTE, USERS_ROUTE } from "@/kernel/routing.ts";
import { cn } from "@/shared/lib/css.ts";

export const Header = () => {
  const location = useLocation();

  return (
    <header className="sticky top-0 z-[1000] bg-white shadow">
      <div className="max-w-[1200px] mx-auto px-8 py-4 flex items-center justify-between">
        <h1 className="text-2xl text-gray-700">React-patterns</h1>
        <nav className="flex gap-6">
          <Link
            to={ROOT_ROUTE}
            className={cn(
              "relative py-2 text-gray-500 hover:text-blue-500 transition-colors",
              "after:opacity-0 after:absolute after:h-[2px] after:right-0 after:left-0 after:bottom-0 after:bg-blue-500",
              location.pathname === ROOT_ROUTE &&
                "text-blue-500 after:opacity-1",
            )}
          >
            Home
          </Link>
          <Link
            to={USERS_ROUTE}
            className={cn(
              "relative py-2 text-gray-500 hover:text-blue-500 transition-colors",
              "after:opacity-0 after:absolute after:h-[2px] after:right-0 after:left-0 after:bottom-0 after:bg-blue-500",
              location.pathname === USERS_ROUTE &&
                "text-blue-500 after:opacity-1",
            )}
          >
            Users
          </Link>
        </nav>
      </div>
    </header>
  );
};
