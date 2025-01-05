import { ColumnModalContext } from "../components/column-modal-context";
import { useContext } from "react";

export function useColumnModalOpen() {
  const context = useContext(ColumnModalContext);

  if (!context) {
    throw new Error(
      "ColumnModalContext must be used within a ColumnModalProvider",
    );
  }

  return {
    openColumnModal: context.openColumnModal,
    editColumn: context.editColumn,
  };
}
