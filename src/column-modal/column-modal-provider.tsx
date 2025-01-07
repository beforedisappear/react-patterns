import { ColumnModalContext } from "./components/column-modal-context";
import { useColumnModal } from "./hooks/use-column-modal";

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
