import { Card } from "../../../../../services/board/domain";

export const CardForm = ({
  formData,
  onCancel,
  onInputChange,
  disabled,
  submitText,
  extra,
  onSubmit,
}: {
  formData: Omit<Card, "id" | "order">;
  onInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => void;
  submitText: string;
  onCancel: () => void;
  extra?: React.ReactNode;
  disabled?: {
    title?: boolean;
    description?: boolean;
    columnId?: boolean;
  };
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
}) => {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(e);
      }}
      className="space-y-4"
    >
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          type="text"
          id={"title"}
          name={"title"}
          value={formData.title}
          onChange={onInputChange}
          disabled={disabled?.title}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          required
          autoFocus
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          value={formData.description}
          disabled={disabled?.description}
          onChange={onInputChange}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          rows={3}
          // required
        />
      </div>
      {extra}
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={() => {
            onCancel();
          }}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
        >
          {submitText}
        </button>
      </div>
    </form>
  );
};
