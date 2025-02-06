import { useLocation } from "react-router-dom";
import { BoardHeaderSearch, BoardHeaderActions } from "@/features/board";
import { UsersHeaderActions } from "@/features/users";
import { UsersHeaderSearch } from "@/features/users";
import { HeaderNav } from "./header-nav";

export function Header() {
  const location = useLocation();
  const isBoardPage = location.pathname === "/board";
  const isUsersPage = location.pathname === "/users";

  return (
    <header className="mb-4">
      <div className="flex gap-4 items-center justify-between">
        {isBoardPage && (
          <>
            <BoardHeaderActions />
            <HeaderNav />
            <BoardHeaderSearch />
          </>
        )}
        {isUsersPage && (
          <>
            <UsersHeaderSearch />
            <HeaderNav />
            <UsersHeaderActions />
          </>
        )}
      </div>
    </header>
  );
}
