import { useLocation } from "react-router-dom";
import {
  useSearchBoardContext,
  useUnassignedStorageContext,
} from "@/features/board-group";
import { BoardHeaderSearch, BoardHeaderActions } from "@/features/board-group";
import { globalEventEmitter } from "@/interfaces/modal-events";
import { UsersHeaderActions } from "@/features/users-group";
import {
  useUsersSearchContext,
  UsersHeaderSearch,
} from "@/features/users-group";
import { HeaderNav } from "./header-nav";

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
          <>
            <BoardHeaderActions
              showUnassigned={showUnassigned}
              onAddColumn={openAddColumnModal}
              onShowUnassigned={toggleShowUnassigned}
            />
            <HeaderNav />
            <BoardHeaderSearch
              searchQuery={searchQuery}
              onChangeSearch={setSearchQuery}
            />
          </>
        )}
        {isUsersPage && (
          <>
            <UsersHeaderSearch q={usersSearch} onChangeQ={setUsersSearch} />
            <HeaderNav />
            <UsersHeaderActions onAddUser={openAddUserModal} />
          </>
        )}
      </div>
    </header>
  );
}
