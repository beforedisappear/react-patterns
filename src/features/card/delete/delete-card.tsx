import { useDeleteCard } from "./use-delete-card.ts";
import { Button } from "../../../shared/ui/button.tsx";

type DeleteCardProps = {
  id: string;
  onSuccess?: () => void;
};

export const DeleteCard = ({ id, onSuccess }: DeleteCardProps) => {
  const deleteCard = useDeleteCard();

  return (
    <Button
      variant={"flat-destructive"}
      onClick={() => deleteCard(id, onSuccess)}
    >
      Delete
    </Button>
  );
};
