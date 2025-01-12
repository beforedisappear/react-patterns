import { TColumn } from '@/services/board';

import { useState } from 'react';

const DEFAULT_FORM_VALUES: Partial<TColumn> = {};

export const useFormValues = () => {
  const [formValues, setFormValues] = useState(DEFAULT_FORM_VALUES);

  const dropForm = () => {
    setFormValues(DEFAULT_FORM_VALUES);
  };

  const onChangeTitle = (title: string) => {
    setFormValues((prev) => ({ ...prev, title }));
  };

  return {
    formValues,
    onChangeTitle,
    dropForm,
  };
};
