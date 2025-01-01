import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';

type Props = {
  searchQuery: string;
  showUnassigned: boolean;
  onChangeSearchQuery: (v: string) => void;
  onAddColClick: () => void;
  onShowUnassignedClick: () => void;
};

export const BoardHeader = (props: Props) => {
  const {
    searchQuery,
    onAddColClick,
    onChangeSearchQuery,
    onShowUnassignedClick,
    showUnassigned,
  } = props;
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex gap-4 items-center">
        <Button onClick={onAddColClick}>Add Column</Button>
        <Button
          onClick={onShowUnassignedClick}
          variant="outline"
          className={showUnassigned ? 'bg-gray-200 hover:bg-gray-300' : ''}
        >
          {showUnassigned ? 'Hide Unassigned' : 'Show Unassigned'}
        </Button>
      </div>
      <div className="w-64">
        <Input
          placeholder="Search cards..."
          value={searchQuery}
          onChange={onChangeSearchQuery}
        />
      </div>
    </div>
  );
};
