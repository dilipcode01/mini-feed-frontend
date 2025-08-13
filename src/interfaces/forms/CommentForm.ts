export interface CommentFormData {
  content: string;
}

export interface CommentFormErrors {
  content?: string;
}

export interface CommentFormProps {
  onSubmit: (data: CommentFormData) => Promise<void>;
  onCancel?: () => void;
  loading?: boolean;
  placeholder?: string;
  initialData?: Partial<CommentFormData>;
}
