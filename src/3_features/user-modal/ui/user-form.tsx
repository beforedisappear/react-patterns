import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';

type Props = {
  onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void;
  name?: string;
  email?: string;
  role?: string;
  onChangeName?: (v: string) => void;
  onChangeRole?: (v: string) => void;
  onChangeEmail?: (v: string) => void;
  submitButtonText?: string;
  onCancelClick?: () => void;
};

export const UserForm = (props: Props) => {
  const {
    onSubmit,
    onChangeEmail,
    onChangeName,
    onChangeRole,
    onCancelClick,
    email,
    name,
    role,
    submitButtonText = 'submit',
  } = props;

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Label>
        Name
        <Input value={name} onChange={onChangeName} />
      </Label>
      <Label>
        Email
        <Input value={email} onChange={onChangeEmail} />
      </Label>
      <Label>
        Role
        <Input value={role} onChange={onChangeRole} />
      </Label>
      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onCancelClick}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {submitButtonText}
        </Button>
      </div>
    </form>
  );
};
