import { Column } from "@/interfaces/todolist";
import { ChangeEventHandler } from "react";

type TaskFormProps = {
  onSubmit: () => void;
  formData: {
    title: string;
    description: string;
    columnId?: string;
  };
  columns: Column[];
  isCardModalEdit?: boolean;
  formHandlers: {
    onChangeCardTitle: ChangeEventHandler<HTMLInputElement>;
    onChangeCardDescription: ChangeEventHandler<HTMLTextAreaElement>;
    onChangeCardColumn: React.ChangeEventHandler<HTMLSelectElement>;
  };
  formId: string;
};

export function CardForm({
  onSubmit,
  formData,
  formHandlers,
  columns,
  isCardModalEdit,
  formId,
}: TaskFormProps) {
  const { title, description, columnId } = formData;
  const { onChangeCardTitle, onChangeCardDescription, onChangeCardColumn } =
    formHandlers;

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();

        onSubmit();
      }}
      className="space-y-4"
      id={formId}
    >
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          type="text"
          value={title}
          onChange={onChangeCardTitle}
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
          value={description}
          onChange={onChangeCardDescription}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          rows={3}
          required
        />
      </div>
      {isCardModalEdit && (
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Column
          </label>
          <select
            value={columnId || ""}
            onChange={onChangeCardColumn}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          >
            <option value="">No Column</option>
            {columns.map((column) => (
              <option key={column.id} value={column.id}>
                {column.title}
              </option>
            ))}
          </select>
        </div>
      )}
    </form>
  );
}
