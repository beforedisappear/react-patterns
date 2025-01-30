import { useSearchBoardContext, useUnassignedStorageContext } from "@/board";
import { useModalOpen } from "@/modals";
import { HeaderActions } from "./header-actions";
import { HeaderLayout } from "./header-layout";
import { HeaderNav } from "./header-nav";
import { HeaderSearch } from "./header-search";

export function Header() {
  const { searchQuery, setSearchQuery } = useSearchBoardContext();
  const { openAddColumnModal } = useModalOpen();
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
