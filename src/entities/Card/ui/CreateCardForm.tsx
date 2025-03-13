import { useEffect, useState } from "react";
import { ActionsForm } from "@/shared/components/ActionsForm";
import { InputLabel } from "@/shared/components/InputLabel";
import { useModalStore } from "@/shared/ui/Modal";
import { useUsersActions, useUsers, User } from "@/entities/User";

export const CreateCardForm = ({
  activeColumnId,
  createCard,
}: {
  activeColumnId: string | null;
  createCard: (
    columnId: string,
    title: string,
    description: string,
    assigned: string,
  ) => Promise<void>;
}) => {
  const { toggleModal } = useModalStore();
  const [cardTitle, setCardTitle] = useState("");
  const [cardDescription, setCardDescription] = useState("");
  const [cardAssigned, setCardAssigned] = useState("");
  const [cardAssignedOptions, setCardAssignedOptions] = useState<User[]>([]);
  const { fetchUsers } = useUsersActions();
  const { users } = useUsers();

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    setCardAssignedOptions(users);
  }, [users]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();

        if (!activeColumnId) {
          return;
        }
        createCard(activeColumnId, cardTitle, cardDescription, cardAssigned);

        toggleModal("addCard");
        setCardTitle("");
        setCardDescription("");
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
      <ActionsForm
        onCancel={() => toggleModal("addCard")}
        submitTitle="Create"
        cancelTitle="Cancel"
      />
    </form>
  );
};
