type Props = {
  children: React.ReactNode;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => Promise<void>
}

export const Form = ({
  handleSubmit,
  children
}: Props) => {
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {children}
    </form>
  );
};
