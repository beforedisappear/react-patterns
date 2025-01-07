import { Button } from "../../../shared/ui/button.tsx";
import { ColumnModalView } from "../../../services/column";
import { ColumnForm } from "../../../services/column";
import { useColumnForm } from "../../../services/column";
import { useModal } from "../../../shared/hooks/use-modal.tsx";
import { useEditColumn } from "./use-edit-column.ts";
import { Column } from "../../../services/column";

export const EditColumn = ({
  column,
  onSuccess,
}: {
  column: Column;
  onSuccess?: () => void;
}) => {
  const { getIsVisible, handleClose, handleOpen } = useModal();
  const { formData, handleInputChange } = useColumnForm();
  const editColumn = useEditColumn();

  const handleSubmit = () => {
    editColumn(column, () => {
      onSuccess?.();
      handleClose("edit-column");
    });
  };

  return (
    <>
      <Button
        variant={"flat-neutral"}
        onClick={() => handleOpen("edit-column")}
      >
        Add column
      </Button>
      <ColumnModalView
        isOpen={getIsVisible("edit-column")}
        onClose={() => handleClose("edit-column")}
        title={"Update column"}
      >
        <ColumnForm
          formData={formData}
          onChangeInput={handleInputChange}
          submitText={"Update column"}
          onSubmit={handleSubmit}
          onCancel={() => handleClose("edit-column")}
        />
      </ColumnModalView>
    </>
  );
};
