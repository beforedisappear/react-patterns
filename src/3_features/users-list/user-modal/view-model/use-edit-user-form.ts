import { TUser, useUsers } from '@/services/user';

import { useFormValues } from './use-form-values';

export const useEditUserForm = ({ editingUser }: { editingUser: TUser | null }) => {
  const formState = useFormValues();
  const { updateUser } = useUsers({ shouldFetch: false });

  const onSubmit = (values: Partial<TUser>) => {
    if (!editingUser) return;
    updateUser({
      id: editingUser.id,
      email: values.email ?? '',
      name: values.name ?? '',
      role: values.role ?? '',
    });
  };

  return {
    ...formState,
    onSubmit,
  };
};
