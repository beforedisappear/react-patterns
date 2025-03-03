import { ModalId, useModalStore } from "./store";

type ModalProps = {
  modalId: ModalId;
  title?: string;
  handleClose?: () => void;
  children?: React.ReactNode;
};

export const Modal = ({
  title,
  handleClose,
  children,
  modalId,
}: ModalProps) => {
  const { toggleModal, modals } = useModalStore();

  if (!modals[modalId]) {
    return null;
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">{title}</h2>
          <button
            onClick={() => {
              toggleModal(modalId);
              handleClose?.();
            }}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};
