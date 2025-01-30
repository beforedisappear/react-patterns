import { NavLink } from "react-router-dom";

export function HeaderNav() {
  return (
    <nav className="flex gap-4">
      <NavLink
        className={({ isActive }) =>
          isActive ? "text-blue-600 underline" : ""
        }
        to="/board"
      >
        Board
      </NavLink>
      <NavLink
        className={({ isActive }) =>
          isActive ? "text-blue-600 underline" : ""
        }
        to="/users"
      >
        Users
      </NavLink>
    </nav>
  );
}
