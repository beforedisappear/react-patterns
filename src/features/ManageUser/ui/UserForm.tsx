import { SimpleForm } from "@/shared/ui/SimpleForm";
import { Input } from "@/shared/ui/Input";

interface UserFormProps {
  name: string;
  email: string;
  role: string;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
  handleNameChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleEmailChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleRoleChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const UserForm = ({
  name,
  email,
  role,
  onSubmit,
  onCancel,
  handleNameChange,
  handleEmailChange,
  handleRoleChange,
}: UserFormProps) => {
  return (
    <SimpleForm onSubmit={onSubmit} onCancel={onCancel} title="Add User">
      <Input
        type="text"
        placeholder="Name"
        value={name}
        onChange={handleNameChange}
      />
      <Input
        type="email"
        placeholder="Email"
        value={email}
        onChange={handleEmailChange}
      />
      <Input
        type="text"
        placeholder="Role"
        value={role}
        onChange={handleRoleChange}
      />
    </SimpleForm>
  );
};
