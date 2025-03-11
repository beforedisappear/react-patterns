import { useState } from "react";
import { useModalStore } from "../../../shared/ui/Modal/store";
import { InputLabel } from "../../../components/InputLabel";
import { ActionsForm } from "../../../components/ActionsForm";

export const CreateColumnForm = ({
  createColumn,
}: {
  createColumn: (title: string) => Promise<void>;
}) => {
  const { toggleModal } = useModalStore();
  const [columnTitle, setColumnTitle] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        createColumn(columnTitle);
        toggleModal("addColumn");
        setColumnTitle("");
      }}
      className="space-y-4"
    >
      <div>
        <InputLabel>Title</InputLabel>
        <input
          type="text"
          value={columnTitle}
          onChange={(e) => setColumnTitle(e.target.value)}
          className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
          required
          autoFocus
        />
      </div>
      <ActionsForm
        cancelTitle="Cancel"
        submitTitle="Create"
        onCancel={() => toggleModal("addColumn")}
      />
    </form>
  );
};
