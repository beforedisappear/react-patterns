import { FC } from "react";
import { Input, Label } from "../../../shared/ui/form";
import { handleSubmit } from "../../../shared/lib/form.ts";
import { ColumnFormData } from "../domain.ts";
import { useColumnForm } from "../view-model/use-column-form.ts";

type ColumnFormProps = {
  isEdit: boolean;
  initialData: ColumnFormData;
  submit: (data: ColumnFormData) => void;
  cancel: () => void;
  onSuccess: () => void;
};

export const ColumnForm: FC<ColumnFormProps> = ({
  initialData,
  submit,
  isEdit,
  cancel,
  onSuccess,
}) => {
  const { reset, data, titleInputProps } = useColumnForm(initialData);

  const onSubmit = handleSubmit({
    data,
    reset,
    submit,
    onSuccess,
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <Label>Title</Label>
        <Input type="text" required autoFocus {...titleInputProps} />
      </div>
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={cancel}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
        >
          {isEdit ? "Update" : "Create"}
        </button>
      </div>
    </form>
  );
};
