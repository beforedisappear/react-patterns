import { CardType } from "@/interfaces/types";
import React from "react";

export interface CardsApi {
  fetchCards: () => Promise<CardType[]>;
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
  ) => Promise<CardType>;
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
