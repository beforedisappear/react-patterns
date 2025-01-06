import { ROUTES } from '@/kernel/router';

import { Link } from 'react-router-dom';

export const Header = () => {
  return (
    <header className="bg-gray-800 text-white shadow-md">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <div className="text-xl font-bold">
          <Link to={ROUTES.index} className="hover:text-gray-300">
            MyApp
          </Link>
        </div>
        <nav className="flex space-x-4">
          <Link
            to={ROUTES.index}
            className="hover:text-gray-300 transition-colors duration-200"
          >
            Home
          </Link>
          <Link
            to={ROUTES.board}
            className="hover:text-gray-300 transition-colors duration-200"
          >
            Board
          </Link>
          <Link
            to={ROUTES.users}
            className="hover:text-gray-300 transition-colors duration-200"
          >
            Users
          </Link>
        </nav>
      </div>
    </header>
  );
};
