"use client";

import { useState, useEffect } from "react";
import { Button, Loading } from "@/components/common";
import { CommentForm } from "../CommentForm/CommentForm";
import { useCommentsApi } from "@/hooks/api";
import { Comment } from "@/interfaces/entities/Comment";
import { formatDate, formatFullDate } from "@/lib/utils";
import {
  CommentsContainer,
  CommentsHeader,
  CommentsTitle,
  ActionButtons,
  CommentsList,
  CommentItem,
  CommentContent,
  CommentMeta,
  CommentDate,
  EmptyState,
  EmptyStateIcon,
  EmptyStateText,
  ErrorMessage,
  CommentUser,
  ShowCommentsButton,
} from "./CommentSection.styles";

interface CommentSectionProps {
  postId: string;
}

export function CommentSection({ postId }: CommentSectionProps) {
  const [showComments, setShowComments] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const { comments, loading, error, hasLoaded, fetchComments, createComment } = useCommentsApi(postId);

  useEffect(() => {
    if (showComments && !hasLoaded) {
      fetchComments();
    }
  }, [showComments, hasLoaded, fetchComments]);

  const handleToggleComments = () => {
    setShowComments(!showComments);
    setShowForm(false);
  };

  const handleToggleForm = () => {
    setShowForm(!showForm);
  };

  const handleCreateComment = async (commentData: { content: string }) => {
    await createComment(commentData);
    setShowForm(false);
  };

  const commentsCount = comments.length;

  return (
    <CommentsContainer>
      <CommentsHeader>
        <ActionButtons>
          <Button variant="ghost" size="xs" onClick={handleToggleComments}>
            {showComments ? (
              <>
                <i className="fa-solid fa-caret-up"></i> Hide Comments
              </>
            ) : (
              <>
                <i className="fa-solid fa-caret-down"></i> Show Comments
              </>
            )}
          </Button>
        </ActionButtons>
        <CommentsTitle>
          <i className="fa-regular fa-message"></i>
          {commentsCount}
          <span>Comments </span>
        </CommentsTitle>
      </CommentsHeader>

      {showComments && (
        <>
          {showForm && (
            <CommentForm
              onSubmit={handleCreateComment}
              onCancel={() => setShowForm(false)}
              loading={loading}
            />
          )}

          {error && <ErrorMessage>{error}</ErrorMessage>}

          {loading && !hasLoaded ? (
            <Loading variant="dots" text="Loading comments..." />
          ) : (
            <CommentsList>
              {comments.length === 0 ? (
                <EmptyState>
                  <EmptyStateIcon>💬</EmptyStateIcon>
                  <EmptyStateText>
                    No comments yet. Be the first to share your thoughts!
                  </EmptyStateText>
                </EmptyState>
              ) : (
                comments.map((comment: Comment) => (
                  <CommentItem key={comment.id}>
                    <CommentMeta>
                      <CommentUser>{comment?.userName ?? "Anonymous"}</CommentUser>
                      <CommentDate title={formatFullDate(comment.createdAt)}>
                        {formatDate(comment.createdAt)}
                      </CommentDate>
                    </CommentMeta>
                    <CommentContent>{comment.content}</CommentContent>
                  </CommentItem>
                ))
              )}
            </CommentsList>
          )}

          <ShowCommentsButton>
            {showComments && (
              <Button variant="outline" size="xs" onClick={handleToggleForm}>
                {showForm ? "Cancel" : "Add Comment"}
              </Button>
            )}
          </ShowCommentsButton>
        </>
      )}
    </CommentsContainer>
  );
}
