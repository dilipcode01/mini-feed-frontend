"use client";

import { useState, useCallback } from 'react';
import { Comment, CreateCommentRequest } from '@/interfaces/entities/Comment';
import { commentsApi } from '@/lib/api/comments';

export function useCommentsApi(postId: string) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasLoaded, setHasLoaded] = useState(false);

  const fetchComments = useCallback(async () => {
    if (!postId) return;
    
    try {
      setLoading(true);
      setError(null);
      
      const fetchedComments = await commentsApi.getCommentsByPostId(postId);
      setComments(fetchedComments);
      setHasLoaded(true);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch comments';
      setError(errorMessage);
      console.error('Error fetching comments:', err);
    } finally {
      setLoading(false);
    }
  }, [postId]);

  const createComment = useCallback(async (commentData: CreateCommentRequest) => {
    try {
      const newComment = await commentsApi.createComment(postId, commentData);
      
      setComments(prevComments => [...prevComments, newComment]);
      
      return newComment;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create comment';
      setError(errorMessage);
      throw err;
    }
  }, [postId]);

  const refreshComments = useCallback(() => {
    if (hasLoaded) {
      fetchComments();
    }
  }, [fetchComments, hasLoaded]);

  return {
    comments,
    loading,
    error,
    hasLoaded,
    fetchComments,
    createComment,
    refreshComments,
    setError,
  };
}
