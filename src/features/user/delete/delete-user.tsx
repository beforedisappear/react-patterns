import { Button } from "../../../shared/ui/button.tsx";
import { useDeleteUser } from "./use-delete-user.ts";

export const DeleteUser = ({
  userId,
  onSuccess,
}: {
  userId: string;
  onSuccess?: () => void;
}) => {
  const deleteUser = useDeleteUser();

  return (
    <Button
      variant={"flat-destructive"}
      onClick={() => deleteUser(userId, onSuccess)}
    >
      Delete
    </Button>
  );
};
