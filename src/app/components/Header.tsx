import { Link, useLocation } from "react-router";
import { routes } from "@/kernel/routes";

export const Header = () => {
  const location = useLocation();

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className="text-xl font-bold text-gray-900">Task Manager</h1>
          </div>

          {/* Navigation */}
          <nav className="flex space-x-8">
            <Link
              to={routes.board}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive(routes.board)
                  ? "bg-blue-100 text-blue-700"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              Board
            </Link>
            <Link
              to={routes.userList}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                isActive(routes.userList)
                  ? "bg-blue-100 text-blue-700"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              User List
            </Link>
          </nav>

          {/* Right side - can be used for user menu, notifications, etc. */}
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-500">
              {/* Здесь можно добавить информацию о пользователе или другие элементы */}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
