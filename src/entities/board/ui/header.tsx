import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';

type Props = {
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  showUnassigned: boolean;
  setShowUnassigned: (v: boolean) => void;
  setIsColumnModalOpen: (v: boolean) => void;
};

export const BoardHeader = (props: Props) => {
  const {
    searchQuery,
    setSearchQuery,
    showUnassigned,
    setShowUnassigned,
    setIsColumnModalOpen,
  } = props;
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex gap-4 items-center">
        <Button onClick={() => setIsColumnModalOpen(true)}>Add Column</Button>
        <Button
          onClick={() => setShowUnassigned(!showUnassigned)}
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
          onChange={(v) => setSearchQuery(v)}
        />
      </div>
    </div>
  );
};
