import { TCard, TColumn } from '@/services/board';
import { UsersSelect, useUsers } from '@/services/user';

import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Select } from '@/shared/ui/select';
import { TextArea } from '@/shared/ui/textarea';

type Props = {
  formData?: Omit<TCard, 'id' | 'order'>;
  isEdit?: boolean;
  onChangeTitle?: (v: string) => void;
  onChangeDescription?: (v: string) => void;
  onChangeColumn?: (v: string) => void;
  onChangeWorkerId?: (v: string) => void;
  columns?: TColumn[];
  onCancelClick?: () => void;
  onSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  submitText?: string;
};

export const CardForm = (props: Props) => {
  const {
    onCancelClick,
    formData,
    onChangeColumn,
    onChangeDescription,
    onChangeWorkerId,
    onChangeTitle,
    columns,
    onSubmit,
    isEdit,
    submitText,
  } = props;

  const { users } = useUsers({ shouldFetch: true });

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Label>
        Title
        <Input value={formData?.title ?? ''} onChange={onChangeTitle} required autoFocus />
      </Label>

      <Label>
        Description
        <TextArea
          value={formData?.description ?? ''}
          onChange={onChangeDescription}
          rows={3}
          required
        />
      </Label>

      {isEdit && (
        <Label>
          Column
          <Select value={formData?.columnId ?? undefined} onChange={onChangeColumn}>
            <Select.Option value="">Без колонки</Select.Option>
            {columns?.map((column) => (
              <Select.Option key={column.id} value={column.id}>
                {column.title}
              </Select.Option>
            ))}
          </Select>
        </Label>
      )}
      <Label>
        Worker
        <UsersSelect
          value={formData?.workerId}
          onChangeUser={(u) => onChangeWorkerId?.(u.id)}
          users={users}
        />
      </Label>

      <div className="flex justify-end gap-2">
        <Button variant="secondary" onClick={onCancelClick}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {submitText}
        </Button>
      </div>
    </form>
  );
};
