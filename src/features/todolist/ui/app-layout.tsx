type Props = {
  toolbar: React.ReactNode;
  content: React.ReactNode;
};
export const AppLayout = ({ toolbar, content }: Props) => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        {toolbar}
        <div className="flex gap-4 overflow-x-auto">{content}</div>
      </div>
    </div>
  );
};
