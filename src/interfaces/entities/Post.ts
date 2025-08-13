export interface Post {
  id: string;
  content: string;
  likes: number;
  dislikes: number;
  userId: string;        
  userName: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreatePostRequest {
  content: string;
}

export interface UpdatePostRequest {
  content?: string;
}

export interface LikePostRequest {
  action: 'like' | 'dislike' | 'removeLike' | 'removeDislike';
}
