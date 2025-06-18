export interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export interface Column {
  id: string;
  title: string;
  order: number;
}

export interface ModalsContext {
  editCard: {
    action: (card: Card) => void;
    render: (
      onUpdate: (card: Card) => void,
      columns: Column[],
    ) => React.ReactNode;
  };
  editColumn: {
    action: (column: Column) => void;
    render: (onUpdateColumn: (column: Column) => void) => React.ReactNode;
  };
  addCard: {
    action: (columnId: Column["id"]) => void;
    render: (
      onAddCard: (
        card: Pick<Card, "title" | "description"> & {
          columnId: Card["columnId"];
        },
      ) => void,
    ) => React.ReactNode;
  };
  addColumn: {
    action: (order: Column["order"]) => void;
    render: (
      onAddColumn: (column: Omit<Column, "id">) => void,
    ) => React.ReactNode;
  };
}
