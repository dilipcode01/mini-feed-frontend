export interface PostFormData {
  content: string;
}

export interface PostFormErrors {
  content?: string;
}

export interface PostFormProps {
  onSubmit: (data: PostFormData) => Promise<void>;
  loading?: boolean;
  initialData?: Partial<PostFormData>;
}
