import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';

type Props = {
  title?: string;
  onChangeTitle: (v: string) => void;
  onSubmit?: (e: React.FormEvent<HTMLFormElement>) => void;
  onCancelClick?: () => void;
  submitText?: string;
};

export const ColumnForm = (props: Props) => {
  const { onCancelClick, submitText, title, onSubmit, onChangeTitle } = props;
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Label>
        Title
        <Input value={title} onChange={onChangeTitle} required autoFocus />
      </Label>
      <div className="flex justify-end gap-2">
        <Button onClick={onCancelClick} variant="secondary">
          Cancel
        </Button>
        <Button type="submit">{submitText}</Button>
      </div>
    </form>
  );
};
