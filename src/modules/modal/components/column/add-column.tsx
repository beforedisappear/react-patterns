import { useAddColumnForm } from "./use-add-column-form";
import { useColumnModalContext } from "../modal-context";
import { Modal } from "../modal";
import { ButtonBlue, ButtonGray } from "../button";

import type { ColumnModalProps } from "@/modules/modal";
import { columnEventEmitter } from "@/interfaces/column-modal-events";

export function AddColumnModal({
  createColumn,
}: Pick<ColumnModalProps, "createColumn">) {
  const { isCreateColumnModalOpen, columnEdit, setIsCreateColumnModalOpen } =
    useColumnModalContext();
  const { columnTitle } = columnEdit;

  const { onSubmitColumn, changeColumnTitle } = useAddColumnForm({
    setIsCreateColumnModalOpen,
    columnEdit,
  });

  const closeColumnModal = columnEventEmitter.emit.bind(
    columnEventEmitter,
    "closeColumnModal",
    undefined,
  );

  if (!isCreateColumnModalOpen) return null;

  return (
    <Modal
      header={"Add Column"}
      onClose={closeColumnModal}
      onSubmit={(e) => {
        e.preventDefault();

        onSubmitColumn(createColumn);
      }}
      body={
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Title
          </label>
          <input
            type="text"
            value={columnTitle}
            onChange={changeColumnTitle}
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
            required
            autoFocus
          />
        </div>
      }
      actionButtons={
        <>
          <ButtonGray onClick={closeColumnModal}>Cancel</ButtonGray>

          <ButtonBlue size="medium" type="submit">
            Create
          </ButtonBlue>
        </>
      }
    />
  );
}
