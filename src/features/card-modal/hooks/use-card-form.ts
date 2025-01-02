import { TCard } from '@/entities/board';

import { useEffect, useState } from 'react';

const DEFAULT_FORM_DATA = {
  columnId: '',
  description: '',
  title: '',
} as Omit<TCard, 'id' | 'order'>;

export const useCardForm = ({
  updateCard,
  createCard,
  editingCard,
  activeColumnId,
}: {
  editingCard: TCard | null;
  activeColumnId: string | null;
  createCard?: (
    columnId: string,
    cardTitle: string,
    cardDescription: string
  ) => void;
  updateCard?: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number
  ) => void;
}) => {
  const [formData, setFormData] = useState(DEFAULT_FORM_DATA);

  useEffect(() => {
    if (editingCard) setFormData(editingCard);
  }, [editingCard]);

  const dropForm = () => setFormData(DEFAULT_FORM_DATA);

  const handleSubmit = ({
    columnId,
    description,
    title,
  }: typeof DEFAULT_FORM_DATA) => {
    const colId = editingCard ? columnId : activeColumnId;
    if (editingCard) {
      updateCard?.(
        editingCard.id,
        title,
        description,
        colId === '' ? null : columnId,
        editingCard.order
      );
    } else {
      if (!columnId) {
        return;
      }
      createCard?.(columnId, title, description);
    }
    dropForm();
  };

  const onChangeTitle = (title: string) => {
    setFormData((prev) => ({ ...prev, title }));
  };

  const onChangeDescription = (description: string) => {
    setFormData((prev) => ({ ...prev, description }));
  };

  const onChangeColumnId = (columnId: string) => {
    setFormData((prev) => ({ ...prev, columnId }));
  };

  return {
    handleSubmit,
    formData,
    dropForm,
    onChangeColumnId,
    onChangeDescription,
    onChangeTitle,
  };
};
