import { PageLayout } from "@/shared/layouts/PageLayout";
import { UsersList } from "@/entities/User";

export const UserPage = () => {
  return (
    <PageLayout>
      <UsersList />
    </PageLayout>
  );
};
