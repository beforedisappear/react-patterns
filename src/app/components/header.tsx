import {
  useSearchBoardContext,
  useUnassignedStorageContext,
} from "@/features/board-group";
import { HeaderNav } from "./header-nav";
import { BoardHeaderSearch, BoardHeaderActions } from "@/features/board-group";
import { globalEventEmitter } from "@/interfaces/modal-events";
import { useLocation } from "react-router-dom";
import { UsersHeaderActions } from "@/features/users-group";
import {
  useUsersSearchContext,
  UsersHeaderSearch,
} from "@/features/users-group";

export function Header() {
  const { searchQuery, setSearchQuery } = useSearchBoardContext();

  const { showUnassigned, toggleShowUnassigned } =
    useUnassignedStorageContext();

  const { usersSearch, setUsersSearch } = useUsersSearchContext();

  const openAddUserModal = globalEventEmitter.bindEmit("openAddUserModal");
  const openAddColumnModal = globalEventEmitter.bindEmit("openAddColumnModal");

  const location = useLocation();
  const isBoardPage = location.pathname === "/board";
  const isUsersPage = location.pathname === "/users";

  return (
    <header className="mb-4">
      <div className="flex gap-4 items-center justify-between">
        {isBoardPage && (
          <BoardHeaderActions
            showUnassigned={showUnassigned}
            onAddColumn={openAddColumnModal}
            onShowUnassigned={toggleShowUnassigned}
          />
        )}
        {isUsersPage && (
          <UsersHeaderSearch q={usersSearch} onChangeQ={setUsersSearch} />
        )}

        <HeaderNav />
        {isBoardPage && (
          <BoardHeaderSearch
            searchQuery={searchQuery}
            onChangeSearch={setSearchQuery}
          />
        )}
        {isUsersPage && <UsersHeaderActions onAddUser={openAddUserModal} />}
      </div>
    </header>
  );
}
