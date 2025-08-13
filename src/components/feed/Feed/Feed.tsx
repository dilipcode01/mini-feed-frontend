"use client";

import { Button, Loading } from "@/components/common";
import { PostCard } from "../PostCard/PostCard";
import { PostForm } from "../PostForm/PostForm";
import { usePostsApi } from "@/hooks/api";
import {
  FeedContainer,
  FeedHeader,
  FeedTitle,
  FeedSubtitle,
  PostsList,
  ErrorMessage,
  EmptyState,
  EmptyStateIcon,
  EmptyStateTitle,
  EmptyStateText,
  LoadMoreContainer,
  FeedContent,
} from "./Feed.styles";
import Link from "next/link";

export function Feed() {
  const {
    posts,
    loading,
    error,
    createPost,
    updatePostLikes,
    refreshPosts,
    setError,
  } = usePostsApi();

  const handleCreatePost = async (postData: { content: string }) => {
    try {
      await createPost(postData);
    } catch (error) {
      console.error("Failed to create post:", error);
    }
  };

  const handleLike = async (postId: string) => {
    try {
      await updatePostLikes(postId, { action: "like" });
    } catch (error) {
      console.error("Failed to like post:", error);
    }
  };

  const handleDislike = async (postId: string) => {
    try {
      await updatePostLikes(postId, { action: "dislike" });
    } catch (error) {
      console.error("Failed to dislike post:", error);
    }
  };

  const handleRetry = () => {
    setError(null);
    refreshPosts();
  };

  if (loading && posts.length === 0) {
    return <Loading text="Loading your feed..." />;
  }

  return (
    <FeedContainer>
      <FeedHeader>
        <FeedTitle>Community Feed</FeedTitle>
      </FeedHeader>

      <FeedContent>
        <PostForm onSubmit={handleCreatePost} loading={loading} />

        {error && (
          <ErrorMessage>
            <div>{error}</div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleRetry}
              style={{ marginTop: "0.5rem" }}
            >
              Try Again
            </Button>
          </ErrorMessage>
        )}

        <PostsList>
          {posts.length === 0 && !loading ? (
            <EmptyState>
              <EmptyStateIcon><i className="fa-solid fa-star"></i></EmptyStateIcon>
              <EmptyStateTitle>No posts yet</EmptyStateTitle>
              <EmptyStateText>
                Be the first to share something amazing with the community! Your
                thoughts and ideas matter.
              </EmptyStateText>
            </EmptyState>
          ) : (
            posts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onLike={handleLike}
                onDislike={handleDislike}
              />
            ))
          )}
        </PostsList>

      </FeedContent>
    </FeedContainer>
  );
}
