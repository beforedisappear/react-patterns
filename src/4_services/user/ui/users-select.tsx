import { Select } from '@/shared/ui/select';

import { TUser } from '../domain/user';

type Props = {
  className?: string;
  users: TUser[];
  value?: string;
  onChangeUser: (user: TUser) => void;
};

export const UsersSelect = (props: Props) => {
  const { className, users, onChangeUser, value } = props;

  const handleChange = (id: string) => {
    onChangeUser(users.find((u) => u.id === id)!);
  };

  return (
    <Select onChange={handleChange} value={value} className={className}>
      <Select.Option value="">Без исполнителя</Select.Option>
      {users.map((user) => (
        <Select.Option key={user.id} value={user.id}>
          {user.name}
        </Select.Option>
      ))}
    </Select>
  );
};
