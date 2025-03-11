import { useState } from "react";
import { ActionsForm } from "../../../components/ActionsForm";
import { InputLabel } from "../../../components/InputLabel";
import { useModalStore } from "../../../shared/ui/Modal/store";

export const CreateCardForm = ({
  activeColumnId,
  createCard,
}: {
  activeColumnId: string | null;
  createCard: (
    columnId: string,
    title: string,
    description: string,
  ) => Promise<void>;
}) => {
  const { toggleModal } = useModalStore();
  const [cardTitle, setCardTitle] = useState("");
  const [cardDescription, setCardDescription] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();

        if (!activeColumnId) {
          return;
        }
        createCard(activeColumnId, cardTitle, cardDescription);

        toggleModal("addCard");
        setCardTitle("");
        setCardDescription("");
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
      <ActionsForm
        onCancel={() => toggleModal("addCard")}
        submitTitle="Create"
        cancelTitle="Cancel"
      />
    </form>
  );
};
