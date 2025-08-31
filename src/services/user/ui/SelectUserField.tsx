import { AdvancedSelect } from "@/shared/ui/AdvancedSelect";

import { User } from "@/kernel/user";

interface UserOption {
  name: string;
  value: string;
  email: string;
  role: string;
}

interface Props {
  users: User[];
  cardAssigneeId: string;
  handleCardAssigneeIdChange: (assigneeId: string) => void;
}

export const SelectUserField = (props: Props) => {
  const { users, cardAssigneeId, handleCardAssigneeIdChange } = props;

  const options = users.map(
    (user): UserOption => ({
      name: user.name,
      value: user.id,
      email: user.email,
      role: user.role,
    }),
  );

  return (
    <AdvancedSelect<UserOption>
      options={options}
      filtredProps={["name", "email", "role"]}
      selectedOptionValue={cardAssigneeId}
      onFieldSelect={handleCardAssigneeIdChange}
    />
  );
};
