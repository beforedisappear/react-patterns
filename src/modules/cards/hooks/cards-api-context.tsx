import React from "react";

import { createStrictContext, useStrictContext } from "@/shared";

import type { Card } from "@/interfaces/card-modal-events";

export interface CardsApi {
  fetchCards: () => Promise<Card[]>;
  createCard: (newCard: Card) => Promise<Response>;
  updateCard: (card: Card) => Promise<Card>;
  deleteCard: (cardId: Card["id"]) => void;
}

export const cardsApiContext = createStrictContext<CardsApi>();

export function useCardsAPI() {
  return useStrictContext(cardsApiContext);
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
