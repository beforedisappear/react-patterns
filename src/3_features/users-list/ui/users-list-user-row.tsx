import { TUser } from '@/services/user';

import { cn } from '@/shared/lib';

import { ReactNode } from 'react';

type Props = {
  className?: string;
  user: TUser;
  actions: ReactNode;
};

export const UserRow = (props: Props) => {
  const { className, user, actions } = props;
  return (
    <tr className={cn('border-t', className)}>
      <td className="px-6 py-4">{user.name}</td>
      <td className="px-6 py-4">{user.email}</td>
      <td className="px-6 py-4">{user.role}</td>
      <td className="px-6 py-4">{actions}</td>
    </tr>
  );
};
