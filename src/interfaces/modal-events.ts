export interface ModalEvents {
  openModal: (type: string, data?: unknown) => void;
  closeModal: (type: string) => void;
  isModalOpen: (type: string) => boolean;
}

export interface FormEvents<T> {
  onSubmit: (data: T) => void;
  onCancel: () => void;
  onChange: (field: keyof T, value: unknown) => void;
}