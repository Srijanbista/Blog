import { api, sleep } from "./api";
import { Post, PostInput } from "@/types/post";

const RESOURCE = "/posts";

export const fetchPosts = async (): Promise<Post[]> => {
  const { data } = await api.get<Post[]>(RESOURCE, {
    params: { _limit: 20 },
  });
  await sleep();
  return data;
};

export const fetchPostById = async (id: number): Promise<Post> => {
  const { data } = await api.get<Post>(`${RESOURCE}/${id}`);
  await sleep(300);
  return data;
};

export const createPost = async (payload: PostInput): Promise<Post> => {
  const { data } = await api.post<Post>(RESOURCE, {
    ...payload,
    userId: 1,
  });
  await sleep(300);
  return data;
};

export const updatePost = async (
  id: number,
  payload: PostInput,
): Promise<Post> => {
  const { data } = await api.put<Post>(`${RESOURCE}/${id}`, payload);
  await sleep(300);
  return data;
};

export const deletePost = async (id: number) => {
  await api.delete(`${RESOURCE}/${id}`);
  await sleep(300);
  return id;
};

