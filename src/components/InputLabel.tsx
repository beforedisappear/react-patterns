export const InputLabel = ({
  children,
}: {
  children: string | React.ReactNode;
}) => {
  return (
    <label className="block text-sm font-medium text-gray-700">
      {children}
    </label>
  );
};
