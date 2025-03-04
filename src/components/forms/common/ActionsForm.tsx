export const ActionsForm = ({
  onCancel,
  onSubmit,
  submitTitle,
  cancelTitle,
}: {
  onCancel?: () => void;
  onSubmit?: () => void;
  submitTitle: string;
  cancelTitle: string;
}) => {
  return (
    <div className="flex justify-end gap-2">
      <button
        type="button"
        onClick={onCancel}
        className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
      >
        {cancelTitle}
      </button>
      <button
        type="submit"
        onClick={onSubmit}
        className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
      >
        {submitTitle}
      </button>
    </div>
  );
};
