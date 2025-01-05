type Props = {
  title: string;
  children: React.ReactNode
}

export const ModalHeader = ({ title, children }: Props) => {
  return (
    <div className="flex justify-between items-center mb-4">
      <h2 className="text-xl font-semibold">
        {title}
      </h2>
      {children}
    </div>
  );
};
