import {
  createContext,
  Dispatch,
  FC,
  PropsWithChildren,
  SetStateAction,
  useContext,
  useMemo,
  useState,
} from "react";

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

export type Store = {
  cards: Card[];
  columns: Column[];
  setCards: Dispatch<SetStateAction<Card[]>>;
  setColumns: Dispatch<SetStateAction<Column[]>>;
};

const StoreContext = createContext<Store | null>(null);

export const StoreProvider: FC<PropsWithChildren> = ({ children }) => {
  const [columns, setColumns] = useState<Column[]>([]);
  const [cards, setCards] = useState<Card[]>([]);

  const store: Store = useMemo(
    () => ({
      cards,
      setCards,
      columns,
      setColumns,
    }),
    [columns, cards],
  );

  return (
    <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
  );
};

export const useStore = (): Store => {
  const store = useContext(StoreContext);

  if (!store) {
    throw new Error(`useStore must be used within the store`);
  }

  return store;
};
