import { useColumnModalContext } from "./column-modal-context.tsx";

export const useColumnModalOpen = () => {
  const context = useColumnModalContext();

  return {
    onAddColumnClick: context.onAddColumnClick,
    onEditColumnClick: context.onEditColumnClick,
  };
};
