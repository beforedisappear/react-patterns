import { useColumnModalContext } from "./components/modal-context";

export function useColumnModalOpen() {
  const { addColumn, editColumn, activeColumnId, setActiveColumnId } =
    useColumnModalContext();

  return { addColumn, editColumn, activeColumnId, setActiveColumnId };
}
