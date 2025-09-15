import { ColumnModalContext } from "./ColumnModalContext";
import { useColumnModal } from "./useColumnModal";

/**
 * @deprecated use globalEventEmmiter instead
 */
export const ColumnModalProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const value = useColumnModal();

  return (
    <ColumnModalContext.Provider value={value}>
      {children}
    </ColumnModalContext.Provider>
  );
};
