import { FC, Fragment, ReactNode } from "react";

import { Card, Column } from "../domain.ts";

import { useColumnCardSearch } from "../view-model/use-column-card-search.ts";

import {
  DraggableColumn,
  DraggableColumnInner,
  DraggableColumnInnerProps,
  DraggableColumnProps,
} from "../ui/draggable-column.tsx";
import { ColumnSearchInput } from "../ui/search-inputs.tsx";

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
  const { getColumnCardSearchInputProps, getColumnCards } = useColumnCardSearch(
    { boardCards },
  );

  return (
    <DraggableColumn
      title={column.title}
      actions={headerActions}
      search={<ColumnSearchInput {...getColumnCardSearchInputProps(column)} />}
      {...restProps}
    >
      <DraggableColumnInner
        {...getDraggableColumnInnerProps(column, getColumnCards(column.id))}
      >
        {getColumnCards(column.id).map((card) => (
          <Fragment key={card.id}>{renderCard(card)}</Fragment>
        ))}
        {footerActions}
      </DraggableColumnInner>
    </DraggableColumn>
  );
};
