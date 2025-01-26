import { Card, ColumnId } from "../../domain";
import { createContext, useContext } from "react";

export interface CardsRepository {
  getCards(): Promise<Card[]>;
  createCard({
    columnId,
    title,
    description,
  }: {
    columnId: ColumnId | null;
    title: string;
    description: string;
  }): Promise<Card>;
  updateCard({
    id,
    title,
    description,
    order,
  }: {
    id: ColumnId;
    title: string;
    description: string;
    order: number;
  }): Promise<Card>;
  deleteCard(id: ColumnId): Promise<void>;
}

export const cardsRepository = createContext<CardsRepository | null>(null);

export const useCardsRepository = () => {
  const repository = useContext(cardsRepository);
  if (!repository) {
    throw new Error("useCardsRepository must be used within a CardsProvider");
  }
  return repository;
};

export const CardsRepositoryProvider = ({
  children,
  value,
}: {
  children: React.ReactNode;
  value: CardsRepository;
}) => {
  return (
    <cardsRepository.Provider value={value}>
      {children}
    </cardsRepository.Provider>
  );
};
