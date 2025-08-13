"use client";

import { useState } from "react";
import { Button } from "@/components/common";
import { PostFormProps } from "@/interfaces/forms/PostForm";
import { validatePostContent, sanitizeContent } from "@/lib/utils";
import {
  FormContainer,
  FormTitle,
  Form,
  TextArea,
  FormFooter,
  CharacterCount,
  ErrorMessage,
} from "./PostForm.styles";

const MAX_CHARACTERS = 280;
const WARNING_THRESHOLD = 20;

export function PostForm({ onSubmit, loading = false }: PostFormProps) {
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError(null);

    const validation = validatePostContent(content);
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
    } catch (error) {
      console.error("Failed to create post:", error);
      setError("Failed to create post. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const isOverLimit = content.length > MAX_CHARACTERS;
  const isWarning = content.length > MAX_CHARACTERS - WARNING_THRESHOLD;
  const canSubmit =
    content.trim().length > 0 && !isOverLimit && !isSubmitting && !loading;

  return (
    <FormContainer>
      <FormTitle>What's on your mind?</FormTitle>
      <Form onSubmit={handleSubmit}>
        <TextArea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Share your thoughts with the community..."
          disabled={isSubmitting || loading}
          $hasError={!!error || isOverLimit}
        />

        {error && <ErrorMessage>{error}</ErrorMessage>}

        <FormFooter>
          <CharacterCount
            $isOver={isOverLimit}
            $isWarning={isWarning && !isOverLimit}
          >
            {content.length}/{MAX_CHARACTERS}
          </CharacterCount>

          <Button
            type="submit"
            variant="primary"
            disabled={!canSubmit}
            size="sm"
          >
            {isSubmitting ? "Posting..." : "Post"}
            <i className="fa-regular fa-paper-plane"></i>
          </Button>
        </FormFooter>
      </Form>
    </FormContainer>
  );
}
