import { FC, Fragment, ReactNode } from "react";

import { Card, Column } from "../domain";

import { useColumnCardSearch } from "../view-model/use-column-card-search";

import {
  DraggableColumn,
  DraggableColumnInner,
  DraggableColumnInnerProps,
  DraggableColumnProps,
} from "../ui/draggable-column";
import { ColumnSearchInput } from "../ui/search-inputs";

type SortableColumnProps = {
  column: Column;
  headerActions: ReactNode;
  footerActions: ReactNode;
  getDraggableColumnInnerProps: (
    column: Column,
    columnCards: unknown[],
  ) => DraggableColumnInnerProps;
  renderCard: (card: Card) => ReactNode;
  boardCards: Card[];
} & Pick<
  DraggableColumnProps,
  "isDraggedOver" | "onDragOver" | "onDragEnd" | "onDragStart" | "onDrop"
>;

export const SortableColumn: FC<SortableColumnProps> = ({
  column,
  headerActions,
  footerActions,
  getDraggableColumnInnerProps,
  renderCard,
  boardCards,
  ...restProps
}) => {
  const { columnCards, columnCardSearchInputProps } = useColumnCardSearch({
    boardCards,
    columnId: column.id,
  });

  return (
    <DraggableColumn
      title={column.title}
      actions={headerActions}
      search={<ColumnSearchInput {...columnCardSearchInputProps} />}
      {...restProps}
    >
      <DraggableColumnInner
        {...getDraggableColumnInnerProps(column, columnCards)}
      >
        {columnCards.map((card) => (
          <Fragment key={card.id}>{renderCard(card)}</Fragment>
        ))}
        {footerActions}
      </DraggableColumnInner>
    </DraggableColumn>
  );
};
