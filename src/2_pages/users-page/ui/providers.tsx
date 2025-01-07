import { useUserModalOpen } from '@/features/user-modal';
import { UsersListModalsProvider } from '@/features/users-list';

import { ReactNode, useMemo } from 'react';

type Props = {
  children: ReactNode;
};

export const Providers = (props: Props) => {
  const { children } = props;
  const { addModal, editModal } = useUserModalOpen();

  const usersListValue = useMemo(
    () => ({
      openCreateUserModal: () => addModal.setOpen(true),
      openEditUserModal: editModal.openEditUserModal,
    }),
    []
  );

  return (
    <UsersListModalsProvider value={usersListValue}>
      {children}
    </UsersListModalsProvider>
  );
};
