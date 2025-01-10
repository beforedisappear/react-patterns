import { Select, SelectProps } from '@/shared/ui/select';

import { TUser } from '../domain/user';

type Props = {
  className?: string;
  users: TUser[];
  value?: string;
  onChangeUser?: (user: TUser) => void;
} & SelectProps<string>;

export const UsersSelect = (props: Props) => {
  const { className, users, onChangeUser, value, ...rest } = props;

  const handleChange = (id: string) => {
    onChangeUser?.(users.find((u) => u.id === id)!);
  };

  return (
    <Select onChange={handleChange} value={value} className={className} {...rest}>
      <Select.Option value="">Без исполнителя</Select.Option>
      {users.map((user) => (
        <Select.Option key={user.id} value={user.id}>
          {user.name}
        </Select.Option>
      ))}
    </Select>
  );
};
