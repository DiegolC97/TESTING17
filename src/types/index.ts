import { type User, type Post } from '@prisma/client';

export type UserWithPosts = User & {
  posts: Post[];
};

export type PostWithAuthor = Post & {
  author: User;
};

export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}