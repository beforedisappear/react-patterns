type Props = {
  text: string;
};

export const ButtonSubmit = ({ text }: Props) => (
  <button
    type="submit"
    className="px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-md hover:bg-blue-600"
  >
    {text}
  </button>
)
