import { useDeleteColumn } from "./use-delete-column.ts";
import { Button } from "../../../shared/ui/button.tsx";

export const DeleteColumn = ({
  id,
  onSuccess,
}: {
  id: string;
  onSuccess?: () => void;
}) => {
  const deleteColumn = useDeleteColumn();

  return (
    <Button
      variant={"flat-destructive"}
      onClick={() => deleteColumn(id, onSuccess)}
    >
      Delete
    </Button>
  );
};
