import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Modal, ModalProps } from '@/shared/ui/modal';

import { Column } from '../model/types';

type Props = {
  className?: string;
  editingColumn: Column | null;
  onSubmit: (columnTitle: string) => void;
  columnTitle: string;
  setColumnTitle: (v: string) => void;
} & ModalProps;

export const ColumnModal = (props: Props) => {
  const {
    open,
    onOpenChange,
    editingColumn,
    onSubmit,
    columnTitle,
    setColumnTitle,
  } = props;
  return (
    <Modal
      title={
        <h2 className="text-xl font-semibold">
          {editingColumn ? 'Edit Column' : 'Add Column'}
        </h2>
      }
      onOpenChange={onOpenChange}
      open={open}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSubmit?.(columnTitle);
        }}
        className="space-y-4"
      >
        <Label>
          Title
          <Input
            value={columnTitle}
            onChange={(v) => setColumnTitle(v)}
            required
            autoFocus
          />
        </Label>

        <div className="flex justify-end gap-2">
          <Button
            onClick={() => {
              onOpenChange(false);
            }}
            variant="secondary"
          >
            Cancel
          </Button>
          <Button type="submit">{editingColumn ? 'Update' : 'Create'}</Button>
        </div>
      </form>
    </Modal>
  );
};
