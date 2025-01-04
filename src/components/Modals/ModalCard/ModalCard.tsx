import { useModalCard } from "./useModalCard";

type Props = {
  modalHeader: React.ReactNode;
  modalForm: React.ReactNode;
}

export const ModalCard = ({ modalHeader, modalForm,  }: Props) => {
  const {isCardModalOpen} = useModalCard()
  
  if (!isCardModalOpen) {return null}
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        {modalHeader}
        {modalForm}
      </div>
    </div>
  );
};
