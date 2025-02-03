import {
  useSearchBoardContext,
  useUnassignedStorageContext,
} from "@/modules/board";
import { HeaderActions } from "./header-actions";
import { HeaderLayout } from "./header-layout";
import { HeaderNav } from "./header-nav";
import { HeaderSearch } from "./header-search";
import { globalEventEmitter } from "@/interfaces/modal-events";

export function Header() {
  const { searchQuery, setSearchQuery } = useSearchBoardContext();

  const openAddColumnModal = globalEventEmitter.bindEmit("openAddColumnModal");

  const { showUnassigned, toggleShowUnassigned } =
    useUnassignedStorageContext();
  return (
    <HeaderLayout>
      <HeaderActions
        showUnassigned={showUnassigned}
        onAddColumn={openAddColumnModal}
        onShowUnassigned={toggleShowUnassigned}
      />
      <HeaderNav />
      <HeaderSearch searchQuery={searchQuery} onChangeSearch={setSearchQuery} />
    </HeaderLayout>
  );
}
