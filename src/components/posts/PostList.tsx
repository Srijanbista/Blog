"use client";

import Link from "next/link";
import { FiEdit2, FiTrash2 } from "react-icons/fi";
import { Post } from "@/types/post";
import { Button } from "@/components/ui/Button";

type PostListProps = {
  posts: Post[];
  onDelete: (id: number) => void;
  deletingId?: number | null;
};

export const PostList = ({ posts, onDelete, deletingId }: PostListProps) => {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {posts.map((post) => (
        <article
          key={post.id}
          className="flex flex-col justify-between rounded-xl border border-black/10 bg-white p-5 text-slate-700 shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-white/80"
        >
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              {post.title}
            </h3>
            <p className="mt-2 line-clamp-3 text-sm leading-relaxed">{post.body}</p>
            {post.tags && post.tags.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-blue-700 dark:text-blue-200">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-blue-100 px-2 py-1 text-blue-800 dark:bg-blue-600/30 dark:text-blue-100"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="mt-6 flex items-center justify-between">
            <Link
              href={`/posts/${post.id}/edit`}
              className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-400 dark:text-blue-300 dark:hover:text-blue-100"
            >
              <FiEdit2 /> Edit
            </Link>
            <Button
              variant="ghost"
              className="text-red-500 hover:text-red-400 dark:text-red-300 dark:hover:text-red-100"
              icon={<FiTrash2 />}
              loading={deletingId === post.id}
              onClick={() => onDelete(post.id)}
            >
              Delete
            </Button>
          </div>
        </article>
      ))}
    </div>
  );
};

