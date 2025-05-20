import { ChangeEventHandler } from "react";

type ColumnFormProps = {
  onSubmit: () => void;
  onChangeColumnTitle: ChangeEventHandler<HTMLInputElement>;
  columnTitle: string;
  formId: string;
};

export default function ColumnForm({
  onSubmit,
  columnTitle,
  onChangeColumnTitle,
  formId,
}: ColumnFormProps) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();

        onSubmit();
      }}
      id={formId}
      className="space-y-4"
    >
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          type="text"
          value={columnTitle}
          onChange={onChangeColumnTitle}
          className="w-full mt-1 block  rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          required
          autoFocus
        />
      </div>
    </form>
  );
}
