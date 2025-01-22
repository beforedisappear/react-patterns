import { TUser } from '@/services/user';

import { useFormValues } from './use-form-values';

export const useEditUserForm = ({
  editingUser,
  updateUser,
}: {
  editingUser: TUser | null;
  updateUser: (user: TUser) => void;
}) => {
  const formState = useFormValues();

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
    formValues: {
      ...editingUser,
      ...formState.formValues,
    },
    onSubmit,
  };
};
