import { useEditColumnForm } from "./use-edit-column-form";
import { useColumnModalContext } from "../modal-context";
import { Modal } from "../modal";
import { ButtonBlue, ButtonGray } from "../button";

import type { ColumnModalProps } from "@/modules/modal";
import { columnEventEmitter } from "@/interfaces/column-modal-events";

export function EditColumnModal({
  updateColumn,
}: Pick<ColumnModalProps, "updateColumn">) {
  const { isEditColumnModalOpen, columnEdit, setIsEditColumnModalOpen } =
    useColumnModalContext();
  const { columnTitle } = columnEdit;

  const { onSubmitColumn, changeColumnTitle } = useEditColumnForm({
    setIsEditColumnModalOpen,
    columnEdit,
  });

  const closeColumnModal = columnEventEmitter.emit.bind(
    columnEventEmitter,
    "closeColumnModal",
    undefined,
  );
  if (!isEditColumnModalOpen) return null;

  return (
    <Modal
      header={"Edit Column"}
      onClose={closeColumnModal}
      onSubmit={(e) => {
        e.preventDefault();

        onSubmitColumn(updateColumn);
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
            Update
          </ButtonBlue>
        </>
      }
    />
  );
}
