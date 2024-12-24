import { Card } from "../../domain";

export const CardActions = ({card, deleteCard, setEditingCard, setIsCardModalOpen}: {setEditingCard: (card: Card) => void, setIsCardModalOpen: (isOpen: boolean) => void, card: Card, deleteCard: (cardId: string) => void})  => {
  return (
    <>
      <button
        onClick={() => {
          setEditingCard(card);
          setIsCardModalOpen(true);
        }}
        className="text-gray-600 hover:text-gray-800 text-sm"
      >
        Edit
      </button>
      <button
        onClick={() => deleteCard(card.id)}
        className="text-red-600 hover:text-red-800 text-sm"
      >
        Delete
      </button>
    </>
  )
}