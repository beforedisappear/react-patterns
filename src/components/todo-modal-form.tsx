import { useEffect, useState } from 'react';
import { Card } from '../App';

export function TodoModalForm({
  createCard,
  updateCard,
  activeColumnId,
  editingCard,
  actions,
  editingCardView,
  afterSubmitForm,
}: {
  createCard: (columnId: string, title: string, description: string) => void;
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number
  ) => void;
  activeColumnId: string | null;
  editingCard: Card | null;
  actions: React.ReactNode;
  editingCardView: (
    cardColumnId: string,
    setCardColumnId: (columnId: string) => void
  ) => React.ReactNode;
  afterSubmitForm?: () => void;
}) {
  const [cardTitle, setCardTitle] = useState<string>('');
  const [cardDescription, setCardDescription] = useState<string>('');
  const [cardColumnId, setCardColumnId] = useState<string>('');

  useEffect(() => {
    if (editingCard) {
      setCardTitle(editingCard.title);
      setCardDescription(editingCard.description);
      setCardColumnId(editingCard.columnId ?? '');
    } else {
      setCardTitle('');
      setCardDescription('');
      setCardColumnId(activeColumnId || '');
    }
  }, [editingCard, activeColumnId]);

  const onSetCardColumnId = (columnId: string) => {
    setCardColumnId(columnId);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const columnId = editingCard ? cardColumnId : activeColumnId;

        if (editingCard) {
          updateCard(
            editingCard.id,
            cardTitle,
            cardDescription,
            columnId === '' ? null : columnId,
            editingCard.order
          );
        } else {
          if (!columnId) {
            return;
          }
          createCard(columnId, cardTitle, cardDescription);
        }

        afterSubmitForm?.();
        setCardTitle('');
        setCardDescription('');
        setCardColumnId('');
      }}
      className="space-y-4"
    >
      <div>
        <label className="block text-sm font-medium text-gray-700">Title</label>
        <input
          type="text"
          value={cardTitle}
          onChange={(e) => setCardTitle(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          required
          autoFocus
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">
          Description
        </label>
        <textarea
          value={cardDescription}
          onChange={(e) => setCardDescription(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          rows={3}
          required
        />
      </div>
      {editingCard && editingCardView(cardColumnId, onSetCardColumnId)}
      <div className="flex justify-end gap-2">{actions}</div>
    </form>
  );
}
