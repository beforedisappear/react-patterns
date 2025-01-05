import { Modal, ModalTitle } from "../../../shared/ui/modal.tsx";

export const ColumnModalView = ({
  isOpen,
  children,
  onClose,
  title,
}: {
  isOpen: boolean;
  children: React.ReactNode;
  onClose: () => void;
  title: string;
}) => {
  return (
    <Modal
      open={isOpen}
      onClose={onClose}
      renderTitle={() => <ModalTitle text={title} />}
    >
      <div onClick={(e) => e.stopPropagation()}>{children}</div>
    </Modal>
  );
};
