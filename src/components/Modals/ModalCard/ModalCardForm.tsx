import { ModalCardFormCreate } from "./ModalCardFormCreate";
import { ModalCardFormUpdate } from "./ModalCardFormUpdate";
import { useModalCard } from "./useModalCard";

interface Column {
  id: string;
  title: string;
  order: number;
}

type Props = {
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
  ) => Promise<void>;
  createCard: (
    columnId: string,
    title: string,
    description: string,
  ) => Promise<void>;
  columns: Column[];
};

export const ModalCardForm = ({
  updateCard,
  createCard,
  columns,
}: Props) => {

  const { editingCard } = useModalCard()
  return editingCard ? (
    <ModalCardFormUpdate updateCard={updateCard} columns={columns} />
  ) : (
    <ModalCardFormCreate createCard={createCard} />
  );
};
