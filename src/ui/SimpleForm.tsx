import { Button } from "./Button";
import { Input } from "./Input";

interface Props {
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
  title?: string;
  value?: string;
  children?: React.ReactNode;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const SimpleForm = ({
  onSubmit,
  onCancel,
  title,
  value,
  onChange,
  children,
}: Props) => {
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {title && value && onChange && (
        <Input
          type="text"
          placeholder={title}
          label={title}
          value={value}
          onChange={onChange}
        />
      )}

      {children}

      <div className="flex justify-end gap-2">
        <Button type="button" onClick={onCancel} variant="quaternary">
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          Submit
        </Button>
      </div>
    </form>
  );
};
