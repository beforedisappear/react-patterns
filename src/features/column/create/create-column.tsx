import { ColumnModalView } from "../../../services/column";
import { useModal } from "../../../shared/hooks/use-modal.tsx";
import { ColumnForm } from "../../../services/column";
import { useColumnForm } from "../../../services/column";
import { useCreateColumn } from "./use-create-column.ts";
import { Button } from "../../../shared/ui/button.tsx";

export const CreateColumn = ({
  order,
  onSuccess,
}: {
  order: number;
  onSuccess?: () => void;
}) => {
  const { getIsVisible, handleClose, handleOpen } = useModal();
  const { formData, handleInputChange } = useColumnForm();

  const createColumn = useCreateColumn();

  const handleSubmit = () => {
    createColumn(formData.title, order, () => {
      onSuccess?.();
      handleClose("create-column");
    });
  };

  return (
    <>
      <Button onClick={() => handleOpen("create-column")}>Add column</Button>
      <ColumnModalView
        isOpen={getIsVisible("create-column")}
        onClose={() => handleClose("create-column")}
        title={"Add column"}
      >
        <ColumnForm
          formData={formData}
          onChangeInput={handleInputChange}
          submitText={"Add column"}
          onSubmit={handleSubmit}
          onCancel={() => handleClose("create-column")}
        />
      </ColumnModalView>
    </>
  );
};
