import { Link } from "react-router";

export const Header = () => {
  return (
    <header>
      <div className="container mx-auto p-4">
        <nav className="flex gap-4">
          <Link to="/" className="hover:text-sky-700 focus:text-sky-500">
            Board
          </Link>
          <Link to="/users" className="hover:text-sky-700 focus:text-sky-500">
            Users
          </Link>
        </nav>
      </div>
    </header>
  );
};
