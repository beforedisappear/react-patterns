import { Input } from "../../shared/ui/input.tsx";
import { Button } from "../../shared/ui/button.tsx";
import { FormEvent } from "react";

export const UserForm = ({
  formData,
  handleInputChange,
  submitText,
  onSubmit,
  onCancel,
}: {
  formData: {
    name: string;
    email: string;
    role: string;
  };
  handleInputChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => void;
  submitText: string;
  onSubmit: (e: FormEvent) => void;
  onCancel: () => void;
}) => {
  return (
    <form onSubmit={onSubmit}>
      <Input
        name="name"
        placeholder="Name"
        className="w-full p-2 mb-2 border rounded"
        value={formData.name}
        onChange={handleInputChange}
      />
      <Input
        name="email"
        type="email"
        placeholder="Email"
        className="w-full p-2 mb-2 border rounded"
        value={formData.email}
        onChange={handleInputChange}
      />
      <Input
        name="role"
        type="text"
        placeholder="Role"
        className="w-full p-2 mb-4 border rounded"
        value={formData.role}
        onChange={handleInputChange}
      />
      <div className="flex justify-end gap-2">
        <button
          className="bg-gray-500 text-white px-4 py-2 rounded"
          onClick={onCancel}
        >
          Cancel
        </button>
        <Button type={"submit"}>{submitText}</Button>
      </div>
    </form>
  );
};
