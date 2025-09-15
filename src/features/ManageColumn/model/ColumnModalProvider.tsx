import { ColumnModalContext } from "./ColumnModalContext";
import { useColumnModal } from "../hooks/useColumnModal";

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
