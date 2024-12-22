export function FormField({
  title,
  input,
}: {
  title: string;
  input: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">{title}</label>
      {input}
    </div>
  );
}
