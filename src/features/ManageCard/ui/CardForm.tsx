import { SimpleForm } from "@/shared/ui/SimpleForm";
import { TextAreaField } from "@/shared/ui/TextAreaField";

import type { FormEvent, ChangeEvent } from "react";
import type { Column } from "@/kernel/board";
import type { User } from "@/kernel/user";
import { SelectUserField } from "@/services/user";
import { SelectField } from "@/shared/ui/SelectField";

interface BaseProps {
  title: string;
  description: string;
  assigneeId: string;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
  handleCardTitleChange: (e: ChangeEvent<HTMLInputElement>) => void;
  handleCardDescriptionChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  handleCardAssigneeIdChange: (assigneeId: string) => void;
  users: User[];
}

interface EditProps extends BaseProps {
  formType: "edit";
  columnId: string;
  columns: Column[];
  handleCardColumnIdChange: (e: ChangeEvent<HTMLSelectElement>) => void;
}

interface AddProps extends BaseProps {
  formType: "add";
}

export const CardForm = (args: EditProps | AddProps) => {
  const {
    title,
    description,
    assigneeId,
    users,
    onSubmit,
    onCancel,
    handleCardTitleChange,
    handleCardDescriptionChange,
    handleCardAssigneeIdChange,
  } = args;

  return (
    <SimpleForm
      onSubmit={onSubmit}
      onCancel={onCancel}
      title="Edit Card"
      value={title}
      onChange={handleCardTitleChange}
    >
      <TextAreaField
        label="Description"
        value={description}
        onChange={handleCardDescriptionChange}
      />

      {args.formType === "edit" && (
        <SelectField
          label="Column"
          value={args.columnId}
          onChange={args.handleCardColumnIdChange}
          options={args.columns}
          placeholder="No Column"
        />
      )}

      <SelectUserField
        users={users}
        cardAssigneeId={assigneeId}
        handleCardAssigneeIdChange={handleCardAssigneeIdChange}
      />
    </SimpleForm>
  );
};
