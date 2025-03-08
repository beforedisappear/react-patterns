import { useColumnModalContext } from '../providers/use-column-modal-context';

export const useColumnModalOpen = () => {
  const { openColumnModal } = useColumnModalContext();
  return { openColumnModal };
};
