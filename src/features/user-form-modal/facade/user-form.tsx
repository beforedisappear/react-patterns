import { FC } from "react";
import { handleSubmit } from "@/shared/lib/form.ts";
import { UserFormData } from "../domain.ts";
import { useUserForm } from "../view-model/use-user-form.ts";

type UserFormProps = {
  isEdit: boolean;
  initialData: UserFormData;
  submit: (data: UserFormData) => void;
  cancel: () => void;
  onSuccess: () => void;
};

export const UserForm: FC<UserFormProps> = ({
  isEdit,
  cancel,
  onSuccess,
  submit,
  initialData,
}) => {
  const { nameInputProps, emailInputProps, roleInputProps, reset, data } =
    useUserForm(initialData);

  const onSubmit = handleSubmit({
    data,
    reset,
    submit,
    onSuccess,
  });

  return (
    <form onSubmit={onSubmit}>
      <input
        type="text"
        placeholder="Name"
        className="w-full p-2 mb-2 border rounded"
        {...nameInputProps}
      />
      <input
        type="email"
        placeholder="Email"
        className="w-full p-2 mb-2 border rounded"
        {...emailInputProps}
      />
      <input
        type="text"
        placeholder="Role"
        className="w-full p-2 mb-4 border rounded"
        {...roleInputProps}
      />
      <div className="flex justify-end gap-2">
        <button
          className="bg-gray-500 text-white px-4 py-2 rounded"
          onClick={cancel}
        >
          Cancel
        </button>
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          {isEdit ? "Update" : "Create"}
        </button>
      </div>
    </form>
  );
};
