export const HeaderLayout = ({
  actions,
  search,
}: {
  actions: React.ReactNode;
  search: React.ReactNode;
}) => {
  return (
    <div className="flex justify-between items-center mb-4">
      <div className="flex gap-4 items-center">{actions}</div>
      <div className="w-64">{search}</div>
    </div>
  );
};
