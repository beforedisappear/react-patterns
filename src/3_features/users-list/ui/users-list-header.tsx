import { cn } from '@/shared/lib';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';

type Props = {
  className?: string;
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  openCreateUserModal: () => void;
};

export const UsersListHeader = (props: Props) => {
  const {
    className,
    openCreateUserModal,
    searchQuery,
    setSearchQuery,
  } = props;
  return (
    <div
      className={cn(
        'flex justify-between items-center mb-4',
        className
      )}
    >
      <Input
        type="text"
        placeholder="Search users..."
        value={searchQuery}
        onChange={setSearchQuery}
        className="max-w-40"
      />
      <Button onClick={openCreateUserModal} className="shrink-0">
        Add User
      </Button>
    </div>
  );
};
