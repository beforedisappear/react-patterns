import { TUser } from '@/services/user';

import { useState } from 'react';

const DEFAULT_FORM_VALUES: Partial<TUser> = {};

export const useFormValues = () => {
  const [formValues, setFormValues] = useState(DEFAULT_FORM_VALUES);

  const dropForm = () => {
    setFormValues(DEFAULT_FORM_VALUES);
  };

  const onChangeName = (name: string) => {
    setFormValues((prev) => ({ ...prev, name }));
  };

  const onChangeEmail = (email: string) => {
    setFormValues((prev) => ({ ...prev, email }));
  };

  const onChangeRole = (role: string) => {
    setFormValues((prev) => ({ ...prev, role }));
  };

  return {
    formValues,
    dropForm,
    onChangeEmail,
    onChangeName,
    onChangeRole,
  };
};
