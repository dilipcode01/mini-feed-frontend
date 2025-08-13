'use client';

import { useState } from 'react';
import { Post } from '@/interfaces/entities/Post';
import { LikeButton } from '../LikeButton/LikeButton';
import { CommentSection } from '../CommentSection/CommentSection';
import { formatDate, formatFullDate } from '@/lib/utils';
import {
  Card,
  PostHeader,
  PostMeta,
  PostDate,
  PostContent,
  ContentText,
  PostActions,
  PostName,
} from './PostCard.styles';

interface PostCardProps {
  post: Post;
  onLike: (postId: string) => Promise<void>;
  onDislike: (postId: string) => Promise<void>;
}

export function PostCard({ post, onLike, onDislike }: PostCardProps) {
  const [isInteracting, setIsInteracting] = useState(false);

  const handleLike = async () => {
    if (isInteracting) return;
    
    setIsInteracting(true);
    try {
      await onLike(post.id);
    } catch (error) {
      console.error('Failed to like post:', error);
    } finally {
      setIsInteracting(false);
    }
  };

  const handleDislike = async () => {
    if (isInteracting) return;
    
    setIsInteracting(true);
    try {
      await onDislike(post.id);
    } catch (error) {
      console.error('Failed to dislike post:', error);
    } finally {
      setIsInteracting(false);
    }
  };

  return (
    <Card>
      <PostHeader>
        <PostMeta>
          <PostName>{post.userName}</PostName>
          <PostDate 
            dateTime={post.createdAt}
            title={formatFullDate(post.createdAt)}
          >
            {formatDate(post.createdAt)}
          </PostDate>
        </PostMeta>
      </PostHeader>

      <PostContent>
        <ContentText>{post.content}</ContentText>
      </PostContent>

      <PostActions>
        <LikeButton
          likes={post.likes}
          dislikes={post.dislikes}
          onLike={handleLike}
          onDislike={handleDislike}
          disabled={isInteracting}
        />
      </PostActions>

      <CommentSection postId={post.id} />
    </Card>
  );
}
