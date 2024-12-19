export const getSubmitLabel = ({ isEdit }: { isEdit?: boolean } = {}) =>
  isEdit ? "Update" : "Create";
