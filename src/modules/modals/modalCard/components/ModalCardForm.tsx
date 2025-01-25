import { ModalCardFormCreate } from "./ModalCardFormCreate";
import { ModalCardFormUpdate } from "./ModalCardFormUpdate";
import { CardType, ColumnType } from "../../shared/types";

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
  columns: ColumnType[];
  editingCard: CardType | null;
};

export const ModalCardForm = ({
  updateCard,
  createCard,
  columns,
  editingCard,
}: Props) => {
  return editingCard ? (
    <ModalCardFormUpdate updateCard={updateCard} columns={columns} />
  ) : (
    <ModalCardFormCreate createCard={createCard} />
  );
};
