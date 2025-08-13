"use client";

import { useState, useEffect, useCallback } from 'react';
import { Post, CreatePostRequest, LikePostRequest } from '@/interfaces/entities/Post';
import { postsApi } from '@/lib/api/posts';

export function usePostsApi() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPosts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const fetchedPosts = await postsApi.getAllPosts();
      setPosts(fetchedPosts);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch posts';
      setError(errorMessage);
      console.error('Error fetching posts:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const createPost = useCallback(async (postData: CreatePostRequest) => {
    try {
      const newPost = await postsApi.createPost(postData);
      
      setPosts(prevPosts => [newPost, ...prevPosts]);
      
      return newPost;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create post';
      setError(errorMessage);
      throw err;
    }
  }, []);

  const updatePostLikes = useCallback(async (postId: string, action: LikePostRequest) => {
    const originalPost = posts.find(post => post.id === postId);
    
    if (!originalPost) {
      throw new Error('Post not found');
    }

    setPosts(prevPosts =>
      prevPosts.map(post => {
        if (post.id === postId) {
          let updatedPost = { ...post };
          
          switch (action.action) {
            case 'like':
              updatedPost.likes += 1;
              break;
            case 'dislike':
              updatedPost.dislikes += 1;
              break;
            case 'removeLike':
              updatedPost.likes = Math.max(0, updatedPost.likes - 1);
              break;
            case 'removeDislike':
              updatedPost.dislikes = Math.max(0, updatedPost.dislikes - 1);
              break;
          }
          
          return updatedPost;
        }
        return post;
      })
    );

    try {
      const updatedPost = await postsApi.updatePostLikes(postId, action);
      
      setPosts(prevPosts =>
        prevPosts.map(post =>
          post.id === postId ? updatedPost : post
        )
      );
      
      return updatedPost;
    } catch (err) {
      setPosts(prevPosts =>
        prevPosts.map(post =>
          post.id === postId ? originalPost : post
        )
      );
      
      const errorMessage = err instanceof Error ? err.message : 'Failed to update post likes';
      setError(errorMessage);
      throw err;
    }
  }, [posts]);

  const refreshPosts = useCallback(() => {
    fetchPosts();
  }, [fetchPosts]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  return {
    posts,
    loading,
    error,
    createPost,
    updatePostLikes,
    refreshPosts,
    setError,
  };
}
