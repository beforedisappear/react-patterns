interface Props {
  header: React.ReactNode;
  children: React.ReactNode;
}

export const UserListLayout = ({ header, children }: Props) => {
  return (
    <div className="container mx-auto p-4">
      {header}
      {children}
    </div>
  );
};
