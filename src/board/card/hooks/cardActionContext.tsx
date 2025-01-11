import React from "react";

interface Card {
  id: string;
  columnId: string | null;
  title: string;
  description: string;
  order: number;
}

export interface CardsApi {
  fetchCards: () => Promise<Card[]>;
  createCard: ({
    id,
    columnId,
    title,
    description,
    order,
  }: {
    id: string;
    columnId: string;
    title: string;
    description: string;
    order: number;
  }) => void;
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => Promise<Card>;
  deleteCard: (id: string) => void;
}

export const cardApiContext = React.createContext<CardsApi | null>(null);

export function useCardApi() {
  const api = React.useContext(cardApiContext);

  if (!api) {
    throw new Error("useCardApi must be used within a cardApiProvider");
  }

  return api;
}

export function CardApiProvider({
  children,
  value,
}: {
  children: React.ReactNode;
  value: CardsApi;
}) {
  return (
    <cardApiContext.Provider value={value}>{children}</cardApiContext.Provider>
  );
}
