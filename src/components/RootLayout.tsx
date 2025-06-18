export const RootLayout = ({
  header,
  main,
}: {
  header: React.ReactNode;
  main: React.ReactNode;
}) => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        {header}
        {main}
      </div>
    </div>
  );
};
