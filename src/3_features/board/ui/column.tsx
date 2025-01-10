import { sortByOrder, TCard } from '@/services/board';

import { DragHandle } from '@/shared/assets/drag-handle';
import { cn } from '@/shared/lib';
import { Button, ButtonProps } from '@/shared/ui/button';
import { Input, InputProps } from '@/shared/ui/input';

import { useFilteredCards } from '../model/use-filtered-cards';
import { ComponentProps, ReactNode } from 'react';

type Props = Omit<ComponentProps<'div'>, 'title'> & {
  className?: string;
  cards: TCard[];
  renderCard: (c: TCard) => ReactNode;
  renderSearch?: (model: { searchQuery: string; setSearchQuery: (v: string) => void }) => ReactNode;
  title?: ReactNode;
  actions?: ReactNode;
  addCard?: ReactNode;
  dragged?: boolean;
  draggedOver?: boolean;
};

export const Column = (props: Props) => {
  const {
    className,
    dragged,
    draggedOver,
    cards,
    renderCard,
    renderSearch,
    addCard,
    actions,
    title,
    draggable,
    ...rest
  } = props;

  const { filteredCards, searchQuery, setSearchQuery } = useFilteredCards({
    cards,
  });

  const sortedCards = sortByOrder(filteredCards);

  return (
    <div
      className={cn(
        'bg-white rounded-lg shadow-md p-4 min-w-[300px]',
        {
          'opacity-50': dragged,
          'border-t-4 border-t-blue-500': draggedOver,
        },
        className
      )}
      draggable={draggable}
      {...rest}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          {draggable && (
            <div className="cursor-grab active:cursor-grabbing">
              <DragHandle />
            </div>
          )}
          {title}
        </div>
        {actions && <div className="flex gap-2">{actions}</div>}
      </div>
      {renderSearch && (
        <div className="mb-4">
          {renderSearch({
            searchQuery,
            setSearchQuery,
          })}
        </div>
      )}
      <div className={`space-y-2 min-h-[50px]`}>
        {sortedCards.map(renderCard)}
        {addCard}
      </div>
    </div>
  );
};

const Title = ({ children }: { children: ReactNode }) => {
  return <h2 className="text-lg font-semibold">{children}</h2>;
};

const Search = ({
  searchQuery,
  setSearchQuery,
  ...rest
}: {
  searchQuery: string;
  setSearchQuery: (v: string) => void;
} & InputProps<string>) => {
  return (
    <Input
      placeholder="Search in column..."
      value={searchQuery}
      onChange={setSearchQuery}
      {...rest}
    />
  );
};

const AddCardButton = (props: ButtonProps) => {
  return (
    <Button variant="ghost-secondary" {...props}>
      + Add Card
    </Button>
  );
};

const ColumnActions = ({
  onDeleteClick,
  onEditClick,
}: {
  onEditClick?: () => void;
  onDeleteClick?: () => void;
}) => {
  return (
    <>
      <Button onClick={onEditClick} variant="ghost-secondary">
        Edit
      </Button>
      <Button onClick={onDeleteClick} variant="ghost-destructive">
        Delete
      </Button>
    </>
  );
};

/**
 * Базовые реализации компонент, которые тесно связаны с Column  решил запихнуть прямо в Column,
 * чтобы не создавать лишнее дробление на файлы
 */
Column.Title = Title;
Column.Search = Search;
Column.AddCardButton = AddCardButton;
Column.Actions = ColumnActions;
