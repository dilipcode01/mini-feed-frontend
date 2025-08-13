import { apiClient } from './client';
import { API_ENDPOINTS } from './endpoints';
import { Post, CreatePostRequest, LikePostRequest } from '@/interfaces/entities/Post';

export const postsApi = {
  async getAllPosts(): Promise<Post[]> {
    return apiClient.get<Post[]>(API_ENDPOINTS.POSTS);
  },

  async getPostById(id: string): Promise<Post> {
    return apiClient.get<Post>(API_ENDPOINTS.POST_BY_ID(id));
  },

  async createPost(data: CreatePostRequest): Promise<Post> {
    return apiClient.post<Post>(API_ENDPOINTS.POSTS, data);
  },

  async updatePostLikes(id: string, data: LikePostRequest): Promise<Post> {
    return apiClient.put<Post>(API_ENDPOINTS.POST_LIKES(id), data);
  },
};
