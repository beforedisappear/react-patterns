import clsx from "clsx";

import { useFilter } from "../model/useFilter";
import type { Card, Column } from "@/kernel/board";
import type { HTMLAttributes } from "react";

type SearchOnChange = (e: React.ChangeEvent<HTMLInputElement>) => void;

type RenderCard = (card: Card) => React.ReactNode;

type RenderSearch = (
  value: string,
  onChange: SearchOnChange,
) => React.ReactNode;

interface Props {
  dndColumnProps?: HTMLAttributes<HTMLDivElement>;
  dndCardProps?: HTMLAttributes<HTMLDivElement>;
  isDragOver?: boolean;
  dragHandle?: React.ReactNode;
  cards: Card[];
  onAdd?: () => void;
  length: number;
  actionButtons?: React.ReactNode;
  column: Column;
  renderCard: RenderCard;
  renderSearch?: RenderSearch;
}

export const BoardColumn = (props: Props) => {
  const {
    dndColumnProps,
    dndCardProps,
    isDragOver,
    dragHandle,
    renderCard,
    cards,
    renderSearch,
    onAdd,
    actionButtons,
    length,
    column,
  } = props;

  const { searchQuery, setSearchQuery, allFilteredCards } = useFilter({
    cards,
    columns: [column],
  });

  return (
    <div
      draggable
      {...dndColumnProps}
      className={clsx(
        "bg-white rounded-lg shadow-md p-4 min-w-[300px]",
        isDragOver && "border-2 border-blue-500",
      )}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="cursor-grab active:cursor-grabbing">{dragHandle}</div>
          <h2 className="text-lg font-semibold">{column.title}</h2>
        </div>

        {actionButtons}
      </div>

      <div className="mb-4">
        {renderSearch &&
          renderSearch(searchQuery, (e) => setSearchQuery(e.target.value))}
      </div>

      <div
        className={clsx(
          "space-y-2 min-h-[50px]",
          length === 0 &&
            "border-2 border-dashed border-gray-300 rounded-lg p-2",
        )}
        {...dndCardProps}
      >
        {allFilteredCards.map((card) => renderCard(card))}

        {onAdd && (
          <button
            onClick={onAdd}
            className="w-full text-left text-gray-600 hover:text-gray-800 text-sm mt-2"
          >
            + Add Card
          </button>
        )}
      </div>
    </div>
  );
};
