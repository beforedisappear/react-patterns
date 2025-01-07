import { useUsers } from '@/services/user';

import { useFormValues } from './use-form-values';

export const useAddUserForm = () => {
  const { createUser } = useUsers({ shouldFetch: false });
  const formState = useFormValues();

  const onSubmit = () => {
    createUser({
      email: formState.email,
      name: formState.name,
      role: formState.role,
    });
  };

  return {
    ...formState,
    onSubmit,
  };
};
