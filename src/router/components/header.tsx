import {
  useSearchBoardContext,
  useUnassignedStorageContext,
} from "@/modules/board";
import { HeaderActions } from "./header-actions";
import { HeaderLayout } from "./header-layout";
import { HeaderNav } from "./header-nav";
import { HeaderSearch } from "./header-search";
// import { useGlobalModalContext } from "@/interfaces/global-modal.context";
import { globalEventEmitter } from "@/interfaces/event-emitter";

export function Header() {
  const { searchQuery, setSearchQuery } = useSearchBoardContext();
  // const { openAddColumnModal } = useGlobalModalContext();

  const openAddColumnModal = globalEventEmitter.emit.bind(
    globalEventEmitter,
    "openAddColumnModal",
  );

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
