import { cn } from '@/shared/lib';

type Props = {
  className?: string;
};

export const UsersListHead = (props: Props) => {
  const { className } = props;
  return (
    <tr className={cn('bg-gray-100', className)}>
      <th className="px-6 py-3 text-left">Name</th>
      <th className="px-6 py-3 text-left">Email</th>
      <th className="px-6 py-3 text-left">Role</th>
      <th className="px-6 py-3 text-left">Actions</th>
    </tr>
  );
};
