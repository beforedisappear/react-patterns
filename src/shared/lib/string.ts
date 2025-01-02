export const includesCaseInsensitive = ({
  string,
  searchString,
}: {
  string: string;
  searchString: string;
}) => string.toLowerCase().includes(searchString.toLowerCase());
