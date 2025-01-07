import { useUsers } from '@/services/user';

import { TUser } from '@/kernel/user';

import { useFormValues } from './use-form-values';
import { useEffect } from 'react';

export const useEditUserForm = ({
  editingUser,
}: {
  editingUser: TUser | null;
}) => {
  const formState = useFormValues();
  const { updateUser } = useUsers({ shouldFetch: false });

  useEffect(() => {
    if (editingUser) {
      formState.setName(editingUser.name);
      formState.setEmail(editingUser.email);
      formState.setRole(editingUser.role);
    }
  }, [editingUser]);

  const onSubmit = () => {
    if (!editingUser) return;
    updateUser({
      id: editingUser.id,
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
