import { createContext, ReactNode, useContext } from "react";
import { Card } from "../types/Card";

export interface CardsApi {
  fetchCards: () => Promise<Card[]>;
  createCard: (newCard: Card) => Promise<void>;
  updateCard: (
    id: string,
    title: string,
    columnId: string | null,
    order: number,
    description: string,
    assigned: string,
  ) => Promise<Card>;
  deleteCard: (id: string) => Promise<void>;
}

const CardsApiContext = createContext<CardsApi | null>(null);

export function useCardsApi() {
  const api = useContext(CardsApiContext);

  if (!api) {
    throw new Error("useCardsApi must be used within a CardsApiProvider");
  }

  return api;
}

export function CardsApiProvider({
  children,
  value,
}: {
  children: ReactNode;
  value: CardsApi;
}) {
  return (
    <CardsApiContext.Provider value={value}>
      {children}
    </CardsApiContext.Provider>
  );
}
