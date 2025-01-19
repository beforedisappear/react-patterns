import { createContext, useContext } from "react";
import { Card, CreatingCard } from "./use-cards";

export interface CardsApi {
  fetchCards: () => Promise<Card[]>;
  createCard: (card: CreatingCard) => Promise<void>;
  updateCard: (card: Card) => Promise<void>;
  deleteCard: (id: string) => Promise<void>;
}

const cardsApiContext = createContext<CardsApi | null>(null);

export function useCardsApi() {
  const api = useContext(cardsApiContext);
  if (!api) {
    throw new Error("useCardsApi must be used within a CardsApiProvider");
  }
  return api;
}

export function CardsApiProvider({
  children,
  value,
}: {
  children: React.ReactNode;
  value: CardsApi;
}) {
  return (
    <cardsApiContext.Provider value={value}>
      {children}
    </cardsApiContext.Provider>
  );
}
