"use client";

import { useEffect } from "react";
import { toast } from "react-hot-toast";
import { usePostsStore } from "@/store/posts-store";
import { PostInput } from "@/types/post";

export const usePosts = (autoFetch = true) => {
  const { posts, loading, error, fetchAll, fetchOne, addPost, editPost, removePost } =
    usePostsStore();

  useEffect(() => {
    if (autoFetch && posts.length === 0) {
      fetchAll().catch((err) =>
        toast.error(err instanceof Error ? err.message : "Unable to load posts"),
      );
    }
  }, [autoFetch, fetchAll, posts.length]);

  const createPost = async (payload: PostInput) => {
    try {
      const post = await addPost(payload);
      toast.success("Post created");
      return post;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to create post";
      toast.error(message);
      throw err;
    }
  };

  const updatePost = async (id: number, payload: PostInput) => {
    try {
      const post = await editPost(id, payload);
      toast.success("Post updated");
      return post;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to update post";
      toast.error(message);
      throw err;
    }
  };

  const deletePost = async (id: number) => {
    try {
      await removePost(id);
      toast.success("Post removed");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to delete post";
      toast.error(message);
      throw err;
    }
  };

  return {
    posts,
    loading,
    error,
    fetchAll,
    fetchOne,
    createPost,
    updatePost,
    deletePost,
  };
};

