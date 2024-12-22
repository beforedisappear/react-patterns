export function ModalContent({
  modalControls,
  modalForm,
}: {
  modalControls: React.ReactNode;
  modalForm: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-lg p-6 w-full max-w-md">
      {modalControls}
      {modalForm}
    </div>
  );
}
