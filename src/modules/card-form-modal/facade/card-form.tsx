import { FC } from "react";
import { Input, Label, Select, Textarea } from "../../../shared/ui/form";
import { handleSubmit } from "../../../shared/lib/form.ts";
import { CardFormData, Column } from "../domain.ts";
import { useCardForm } from "../view-model/use-card-form.ts";

type CardFormProps = {
  isEdit: boolean;
  columns: Column[];
  initialData: CardFormData;
  submit: (data: CardFormData) => void;
  cancel: () => void;
  onSuccess: () => void;
};

export const CardForm: FC<CardFormProps> = ({
  initialData,
  columns,
  submit,
  cancel,
  isEdit,
  onSuccess,
}) => {
  const {
    data,
    reset,
    descriptionTextareaProps,
    columnIdSelectProps,
    titleInputProps,
  } = useCardForm(initialData);

  const onSubmit = handleSubmit({
    data,
    submit,
    reset,
    onSuccess,
  });

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div>
        <Label>Title</Label>
        <Input type="text" required autoFocus {...titleInputProps} />
      </div>
      <div>
        <Label>Description</Label>
        <Textarea rows={3} required {...descriptionTextareaProps} />
      </div>
      {isEdit && (
        <div>
          <Label>Column</Label>
          <Select {...columnIdSelectProps}>
            <option value="">No Column</option>
            {columns.map((column) => (
              <option key={column.id} value={column.id}>
                {column.title}
              </option>
            ))}
          </Select>
        </div>
      )}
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
