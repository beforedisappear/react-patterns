import { PropsWithChildren } from "react";
import { useActionModal, ActionModal } from "../actionModal";

interface BaseFormModalProps {
  title: string;
  onSubmit: () => void;
  onClose: () => void;
  onChangeModalState: (modalState: {
    isOpen: boolean;
    openModal: () => void;
    closeModal: () => void;
  }) => void;
}

export const BaseFormModal = ({
  title,
  onSubmit,
  onClose,
  onChangeModalState,
  children,
}: PropsWithChildren<BaseFormModalProps>) => {
  const { closeModal, isOpen } = useActionModal(
    (isOpen, openModal, closeModal) => {
      onChangeModalState({ isOpen, openModal, closeModal });
    },
  );

  const dropModal = () => {
    onClose();
    closeModal();
  };

  if (!isOpen) return null;

  return (
    <ActionModal title={title} onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault();

          onSubmit();
          dropModal();
        }}
        className="space-y-4"
      >
        {children}
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={dropModal}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
          >
            {"Create"}
          </button>
        </div>
      </form>
    </ActionModal>
  );
};
