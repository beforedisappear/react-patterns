import { TCard } from '@/kernel/board';
import { TUser } from '@/kernel/user';

import { Select } from '@/shared/ui/select';

type Props = {
  className?: string;
  card: TCard;
  users: TUser[];
  updateCard?: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
    workerId: string
  ) => void;
};

export const WorkerSelect = (props: Props) => {
  const { className, users, card, updateCard } = props;

  const handleChange = (v: string) => {
    updateCard?.(card.id, card.title, card.description, card.columnId, card.order, v);
  };

  return (
    <Select onChange={handleChange} value={card.workerId} className={className}>
      <Select.Option value="">Без исполнителя</Select.Option>
      {users.map((user) => (
        <Select.Option key={user.id} value={user.id}>
          {user.name}
        </Select.Option>
      ))}
    </Select>
  );
};
