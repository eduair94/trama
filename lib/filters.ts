/** The address of a list with what was chosen; an empty choice is left out. */
export const withFilters = (path: string, filters: object) => {
  const query = new URLSearchParams(Object.entries(filters).filter(([, value]) => value) as [string, string][]).toString();
  return `${path}${query && `?${query}`}`;
};
