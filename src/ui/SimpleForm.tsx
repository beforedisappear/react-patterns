import { Button } from "./Button";

interface Props {
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  onCancel: () => void;
  title: string;
  value: string;
  children?: React.ReactNode;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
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
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          type="text"
          value={value}
          onChange={onChange}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          required
          autoFocus
        />
      </div>

      {children}

      <div className="flex justify-end gap-2">
        <Button type="button" onClick={onCancel} variant="quaternary">
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {title}
        </Button>
      </div>
    </form>
  );
};
