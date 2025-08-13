import { apiClient } from './client';
import { API_ENDPOINTS } from './endpoints';
import { Comment, CreateCommentRequest } from '@/interfaces/entities/Comment';

export const commentsApi = {
  async getCommentsByPostId(postId: string): Promise<Comment[]> {
    return apiClient.get<Comment[]>(API_ENDPOINTS.POST_COMMENTS(postId));
  },

  async createComment(postId: string, data: CreateCommentRequest): Promise<Comment> {
    return apiClient.post<Comment>(API_ENDPOINTS.POST_COMMENTS(postId), data);
  },
};
