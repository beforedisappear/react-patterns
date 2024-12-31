import React from 'react';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { Modal, ModalProps } from '@/shared/ui/modal';
import { Select } from '@/shared/ui/select';
import { TextArea } from '@/shared/ui/textarea';
import { Column, Card } from '../model/types';

type Props = {
  columns: Column[];
  editingCard: Card | null;
  cardTitle: string;
  setCardTitle: (value: string) => void;
  cardDescription: string;
  setCardDescription: (value: string) => void;
  cardColumnId: string | null;
  setCardColumnId: (value: string) => void;
  onSubmit?: (data: {
    cardTitle: string;
    cardDescription: string;
    cardColumnId: string | null;
  }) => void;
} & ModalProps;

export const CardModal = ({
  columns,
  editingCard,
  cardTitle,
  setCardTitle,
  cardDescription,
  setCardDescription,
  cardColumnId,
  setCardColumnId,
  onOpenChange,
  open,
  onSubmit,
}: Props) => {
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.({
      cardTitle,
      cardDescription,
      cardColumnId,
    });
  };

  return (
    <Modal
      title={
        <h2 className="text-xl font-semibold">
          {editingCard ? 'Редактировать карточку' : 'Добавить карточку'}
        </h2>
      }
      onOpenChange={onOpenChange}
      open={open}
    >
      <form onSubmit={handleFormSubmit} className="space-y-4">
        <Label>
          Title
          <Input
            value={cardTitle}
            onChange={(v) => setCardTitle(v)}
            required
            autoFocus
          />
        </Label>

        <Label>
          Description
          <TextArea
            value={cardDescription}
            onChange={(v) => setCardDescription(v)}
            rows={3}
            required
          />
        </Label>

        {editingCard && (
          <Label>
            Column
            <Select
              value={cardColumnId ?? undefined}
              onChange={(v) => setCardColumnId(v)}
            >
              <Select.Option value="">Без колонки</Select.Option>
              {columns.map((column) => (
                <Select.Option key={column.id} value={column.id}>
                  {column.title}
                </Select.Option>
              ))}
            </Select>
          </Label>
        )}

        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {editingCard ? 'Обновить' : 'Создать'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
