type Props = {
  children: React.ReactNode;
};

export const FormActions = ({
  children
}: Props) => (
  <div className="flex justify-end gap-2">
    {children}
  </div>
)
