import { Column } from "@/entities/Column";
import { useModalStore } from "@/shared/ui/Modal";
import { InputLabel } from "@/shared/components/InputLabel";
import { ActionsForm } from "@/shared/components/ActionsForm";
import { Card } from "../model/types/Card";
import { useEffect, useState } from "react";
import { User, useUsers, useUsersActions } from "@/entities/User";

export const EditCardForm = ({
  editingCard,
  cardColumnId,
  updateCard,
  cardTitle,
  cardDescription,
  setEditingCard,
  setActiveColumnId,
  setCardTitle,
  setCardDescription,
  setCardColumnId,
  columns,
}: {
  editingCard: Card;
  cardColumnId: string;
  activeColumnId: string | null;
  updateCard: (
    id: string,
    title: string,
    description: string,
    columnId: string | null,
    order: number,
    assigned: string,
  ) => Promise<void>;
  cardTitle: string;
  cardDescription: string;
  setEditingCard: (card: Card | null) => void;
  setActiveColumnId: (id: string | null) => void;
  setCardTitle: (title: string) => void;
  setCardDescription: (description: string) => void;
  setCardColumnId: (id: string) => void;
  columns: Column[];
}) => {
  const { toggleModal } = useModalStore();
  const { fetchUsers } = useUsersActions();
  const [cardAssigned, setCardAssigned] = useState("");
  const [cardAssignedOptions, setCardAssignedOptions] = useState<User[]>([]);
  const { users } = useUsers();

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    setCardAssignedOptions(users);
    setCardAssigned(
      users.filter(({ name }) => name === editingCard.assigned)[0]?.name || "",
    );
  }, [users]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();

        updateCard(
          editingCard.id,
          cardTitle,
          cardDescription,
          cardColumnId ?? null,
          editingCard.order,
          cardAssigned,
        );

        toggleModal("editCard");
        setEditingCard(null);
        setActiveColumnId(null);
        setCardTitle("");
        setCardDescription("");
        setCardColumnId("");
        setCardAssigned("");
      }}
      className="space-y-4"
    >
      <div>
        <InputLabel>Title</InputLabel>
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
        <InputLabel>Description</InputLabel>
        <textarea
          value={cardDescription}
          onChange={(e) => setCardDescription(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          rows={3}
          required
        />
      </div>
      <div>
        <InputLabel>Column</InputLabel>
        <select
          value={cardColumnId}
          onChange={(e) => setCardColumnId(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
        >
          <option value="">No Column</option>
          {columns.map((column) => (
            <option key={column.id} value={column.id}>
              {column.title}
            </option>
          ))}
        </select>
        <div>
          <InputLabel>Assigned</InputLabel>
          <select
            value={cardAssigned}
            onChange={(e) => setCardAssigned(e.target.value)}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          >
            {cardAssignedOptions.map(({ name }) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </div>
      </div>
      <ActionsForm
        onCancel={() => {
          toggleModal("editCard");
          setEditingCard(null);
          setActiveColumnId(null);
        }}
        submitTitle="Update"
        cancelTitle="Cancel"
      />
    </form>
  );
};
