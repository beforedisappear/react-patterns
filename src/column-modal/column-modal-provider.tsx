import { ColumnModalContext } from "./common/column-modal-context";
import { useColumnModal } from "./common/use-column-modal";

export function ColumnModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const columnModal = useColumnModal();
  return (
    <ColumnModalContext.Provider value={columnModal}>
      {children}
    </ColumnModalContext.Provider>
  );
}
