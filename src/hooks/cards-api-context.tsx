import { Card } from "@/interfaces/todolist";
import { createContext, ReactNode, useContext } from "react";

export type CardsApiContextData = {
  fetchCards: () => Promise<Card[]>;
  createCard: (card: Card) => Promise<void>;
  deleteCard: (cardId: string) => Promise<void>;
  updateCard: (card: Card) => Promise<Card>;
};

const CardsApiContext = createContext<CardsApiContextData | null>(null);

// eslint-disable-next-line react-refresh/only-export-components
export const useCardspiContext = () => {
  const api = useContext(CardsApiContext);

  if (!api) {
    throw new Error("can`t use without CardsApiContext");
  }

  return api;
};

export const CardssApiProvider = ({
  children,
  value,
}: {
  children: ReactNode;
  value: CardsApiContextData;
}) => {
  return (
    <CardsApiContext.Provider value={value}>
      {children}
    </CardsApiContext.Provider>
  );
};
