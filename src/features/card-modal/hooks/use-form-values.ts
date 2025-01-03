import { TCard } from '@/entities/board';

import { useState } from 'react';

const DEFAULT_FORM_DATA = {
  columnId: '',
  description: '',
  title: '',
} as Omit<TCard, 'id' | 'order'>;

export const useCardFormValues = () => {
  const [formData, setFormData] = useState(DEFAULT_FORM_DATA);
  const dropForm = () => setFormData(DEFAULT_FORM_DATA);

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
    formData,
    setFormData,
    dropForm,
    onChangeTitle,
    onChangeDescription,
    onChangeColumnId,
  };
};
