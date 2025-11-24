"use client";

import { create } from "zustand";
import { Post, PostInput } from "@/types/post";
import {
  createPost,
  deletePost,
  fetchPostById,
  fetchPosts,
  updatePost,
} from "@/lib/posts-service";

type PostsState = {
  posts: Post[];
  loading: boolean;
  error: string | null;
  selectedPost: Post | null;
  fetchAll: () => Promise<void>;
  fetchOne: (id: number) => Promise<Post | null>;
  addPost: (payload: PostInput) => Promise<Post>;
  editPost: (id: number, payload: PostInput) => Promise<Post>;
  removePost: (id: number) => Promise<void>;
};

export const usePostsStore = create<PostsState>((set, get) => ({
  posts: [],
  loading: false,
  error: null,
  selectedPost: null,
  fetchAll: async () => {
    set({ loading: true, error: null });
    try {
      const data = await fetchPosts();
      set({ posts: data, loading: false });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to load posts";
      set({ error: message, loading: false });
      throw new Error(message);
    }
  },
  fetchOne: async (id: number) => {
    const existing = get().posts.find((post) => post.id === id);
    if (existing) {
      set({ selectedPost: existing });
      return existing;
    }
    set({ loading: true, error: null });
    try {
      const post = await fetchPostById(id);
      set({
        selectedPost: post,
        posts: [...get().posts.filter((p) => p.id !== id), post],
        loading: false,
      });
      return post;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to find post";
      set({ error: message, loading: false });
      return null;
    }
  },
  addPost: async (payload) => {
    set({ loading: true, error: null });
    try {
      const created = await createPost({
        title: payload.title,
        body: payload.body,
        tags: payload.tags,
      });
      const normalized = { ...created, id: created.id ?? Date.now() };
      set({ posts: [normalized, ...get().posts], loading: false });
      return normalized;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to create post";
      set({ error: message, loading: false });
      throw new Error(message);
    }
  },
  editPost: async (id, payload) => {
    set({ loading: true, error: null });
    try {
      const updated = await updatePost(id, payload);
      set({
        posts: get().posts.map((post) => (post.id === id ? { ...post, ...updated } : post)),
        loading: false,
      });
      return updated;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to update post";
      set({ error: message, loading: false });
      throw new Error(message);
    }
  },
  removePost: async (id) => {
    set({ loading: true, error: null });
    try {
      await deletePost(id);
      set({
        posts: get().posts.filter((post) => post.id !== id),
        loading: false,
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : "Unable to delete post";
      set({ error: message, loading: false });
      throw new Error(message);
    }
  },
}));

