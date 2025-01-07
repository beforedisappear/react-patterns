import { ChangeEventHandler } from "react";
import { Input } from "../../../shared/ui/input.tsx";
import { ColumnsSelect } from "../../../services/column";
import { SelectPerformers } from "./select-performers.tsx";
import { User } from "../../../services/user";

type EditCardFormProps = {
  formData: {
    title: string;
    description: string;
    columnId: string | null;
    performerId: string | null;
  };
  handleFields: {
    onChangeInput: ChangeEventHandler;
    onChangeColumnId: (id: string) => void;
    onChangeUser: (user: User) => void;
  };
  onSubmit: (e: React.FormEvent) => Promise<void>;
  onCancel: () => void;
};

export const EditCardForm = ({
  formData,
  handleFields,
  onSubmit,
  onCancel,
}: EditCardFormProps) => {
  return (
    <form onSubmit={onSubmit}>
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <Input
          type="text"
          name={"title"}
          value={formData.title}
          onChange={handleFields.onChangeInput}
          className="mt-1"
          required
          autoFocus
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          name={"description"}
          value={formData.description}
          onChange={handleFields.onChangeInput}
          className="mt-1"
          rows={3}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Column
        </label>
        <ColumnsSelect
          value={formData.columnId}
          onChange={(id) => handleFields.onChangeColumnId(id)}
          className="mt-1"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">User</label>
        <SelectPerformers
          onSelect={handleFields.onChangeUser}
          selectedUserId={formData.performerId}
        />
      </div>
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
        >
          Update
        </button>
      </div>
    </form>
  );
};
