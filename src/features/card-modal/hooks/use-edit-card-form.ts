import { TCard } from '@/entities/board';

import { useCardFormValues } from './use-form-values';
import { useEffect } from 'react';

export const useEditCardForm = ({
  editingCard,
  updateCard,
}: {
  editingCard: TCard | null;
  updateCard?: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number
  ) => void;
}) => {
  const formState = useCardFormValues();

  useEffect(() => {
    if (editingCard) formState.setFormData(editingCard);
  }, [editingCard]);

  const onEditCardSubmit = ({
    columnId,
    description,
    title,
  }: typeof formState.formData) => {
    if (!editingCard) return;
    updateCard?.(
      editingCard.id,
      title,
      description,
      columnId === '' ? null : columnId,
      editingCard.order
    );
    formState.dropForm();
  };

  return {
    onEditCardSubmit,
    ...formState,
  };
};
