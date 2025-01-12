import { useUsers } from '@/services/user';

import { useFormValues } from './use-form-values';

export const useAddUserForm = () => {
  const { createUser } = useUsers({ shouldFetch: false });
  const formState = useFormValues();

  const onSubmit = () => {
    createUser({
      email: formState.formValues.email ?? '',
      name: formState.formValues.name ?? '',
      role: formState.formValues.role ?? '',
    });
  };

  return {
    ...formState,
    onSubmit,
  };
};
