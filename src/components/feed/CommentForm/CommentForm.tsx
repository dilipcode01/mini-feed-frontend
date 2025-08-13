"use client";

import { useState } from "react";
import { Button } from "@/components/common";
import { CommentFormProps } from "@/interfaces/forms/CommentForm";
import { validateCommentContent, sanitizeContent } from "@/lib/utils";
import {
  FormContainer,
  Form,
  TextArea,
  FormActions,
  CharacterCount,
  ButtonGroup,
  ErrorMessage,
} from "./CommentForm.styles";

const MAX_CHARACTERS = 500;

export function CommentForm({
  onSubmit,
  onCancel,
  loading = false,
  placeholder = "Write a comment...",
}: CommentFormProps) {
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError(null);

    const validation = validateCommentContent(content);
    if (validation) {
      setError(validation);
      return;
    }

    setIsSubmitting(true);
    try {
      const sanitizedContent = sanitizeContent(content);
      await onSubmit({ content: sanitizedContent });
      setContent("");
      setError(null);
      if (onCancel) onCancel();
    } catch (error) {
      console.error("Failed to create comment:", error);
      setError("Failed to post comment. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    setContent("");
    setError(null);
    if (onCancel) onCancel();
  };

  const isOverLimit = content.length > MAX_CHARACTERS;
  const canSubmit =
    content.trim().length > 0 && !isOverLimit && !isSubmitting && !loading;

  return (
    <FormContainer>
      <Form onSubmit={handleSubmit}>
        <TextArea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={placeholder}
          disabled={isSubmitting || loading}
          $hasError={!!error || isOverLimit}
        />

        {error && <ErrorMessage>{error}</ErrorMessage>}

        <FormActions>
          <CharacterCount $isOver={isOverLimit}>
            {content.length}/{MAX_CHARACTERS}
          </CharacterCount>

          <ButtonGroup>
            {onCancel && (
              <Button
                type="button"
                variant="ghost"
                size="xs"
                onClick={handleCancel}
                disabled={isSubmitting}
              >
                Cancel
              </Button>
            )}
            <Button
              type="submit"
              variant="primary"
              size="xs"
              disabled={!canSubmit}
              loading={isSubmitting}
            >
              Comment
            </Button>
          </ButtonGroup>
        </FormActions>
      </Form>
    </FormContainer>
  );
}
