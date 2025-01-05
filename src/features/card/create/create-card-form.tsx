import { Input } from "../../../shared/ui/input.tsx";
import { ChangeEventHandler } from "react";
import { Textarea } from "../../../shared/ui/textarea.tsx";
import { Button } from "../../../shared/ui/button.tsx";

type CreateCardFormProps = {
  formData: {
    title: string;
    description: string;
  };
  onChangeInput: ChangeEventHandler;
  onSubmit: (e: React.FormEvent) => Promise<void>;
  onCancel: () => void;
};

export const CreateCardForm = ({
  formData,
  onChangeInput,
  onSubmit,
  onCancel,
}: CreateCardFormProps) => {
  return (
    <form onSubmit={onSubmit}>
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <Input
          name={"title"}
          value={formData.title}
          onChange={onChangeInput}
          className="mt-1"
          required
          autoFocus
        />
      </div>
      <div className={"mb-2"}>
        <label className="block text-sm font-medium text-gray-700">
          Description
        </label>
        <Textarea
          name={"description"}
          value={formData.description}
          onChange={onChangeInput}
          className="mt-1"
          rows={3}
          required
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
        <Button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
        >
          Create
        </Button>
      </div>
    </form>
  );
};
