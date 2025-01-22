import { TCard } from '@/services/board';

import { useCardFormValues } from './use-form-values';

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
    order: number,
    workerId?: string
  ) => void;
}) => {
  const formState = useCardFormValues();

  const onEditCardSubmit = ({
    columnId,
    description,
    title,
    workerId,
  }: typeof formState.formData) => {
    if (!editingCard) return;

    updateCard?.(
      editingCard.id,
      title ?? '',
      description ?? '',
      !columnId ? null : columnId,
      editingCard.order,
      workerId ?? ''
    );
    formState.dropForm();
  };

  return {
    onEditCardSubmit,
    ...formState,
    formData: {
      ...editingCard,
      ...formState.formData,
    },
  };
};
