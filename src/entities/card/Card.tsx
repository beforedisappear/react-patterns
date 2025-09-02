import { ModalType } from "@/consts.ts";
import { ICard, IColumn, ModalTypes } from "@/shared/types.ts";
import IconDnd from "@/shared/components/IconDnd.tsx";
import { useAppContext } from "@/store/AppContext.ts";
import { UsersListSelect } from "@/pages/user/UsersPage.tsx";

export default function Card (
  {
    card,
    onEditCard,
    onDeleteCard
  }:
  {
    card: ICard,
    onEditCard: ({ card, column, columnId, modalType }: {
      card?: ICard
      column?: IColumn
      columnId?: string
      modalType: ModalTypes
    }) => void,
    onDeleteCard: (columnId: string) => void
  }) {
  const { columnsCardsStore } = useAppContext()

  const { updateCard } = columnsCardsStore();

  const onSelect = (selectedUserId: string) => {
    updateCard({...card, selectedUserId})
  }

  return (
    <div className="flex justify-between items-start">
      <div className="flex gap-2">
        <div className="cursor-grab active:cursor-grabbing mt-1">
          <IconDnd />
        </div>
        <div>
          <h3 className="font-medium">{card.title}</h3>
          <p className="text-sm text-gray-600">{card.description}</p>
          <UsersListSelect onSelect={onSelect} selectedUserId={card.selectedUserId} />
        </div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onEditCard({ card, modalType: ModalType.MODAL_EDIT_CARD })}
          className="text-gray-600 hover:text-gray-800 text-sm"
        >
          Edit
        </button>
        <button
          onClick={() => onDeleteCard(card.id)}
          className="text-red-600 hover:text-red-800 text-sm"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
