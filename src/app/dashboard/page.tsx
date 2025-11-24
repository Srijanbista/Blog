"use client";

import Link from "next/link";
import { FiPlusCircle } from "react-icons/fi";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { AppShell } from "@/components/ui/AppShell";
import { EmptyState } from "@/components/ui/EmptyState";
import { Loader } from "@/components/ui/Loader";
import { PostSummary } from "@/components/posts/PostSummary";
import { PostList } from "@/components/posts/PostList";
import { usePosts } from "@/hooks/usePosts";
import { useState } from "react";
import { Button } from "@/components/ui/Button";

export default function DashboardPage() {
  const { posts, loading, deletePost } = usePosts();
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleDelete = async (id: number) => {
    setDeletingId(id);
    try {
      await deletePost(id);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <ProtectedRoute>
      <AppShell>
        <section className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] ">Overview</p>
              <p className="text-sm ">
                Track drafts, publish updates, and keep ideas flowing.
              </p>
            </div>
          </div>

          <PostSummary total={posts.length} published={posts.length} drafts={0} />

          <div className="rounded-3xl border border-black/5 bg-white p-6 text-slate-900 shadow-lg shadow-black/10 dark:border-white/10 dark:bg-white/5 dark:text-white">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Recent posts</h2>
              <Link
                href="/posts/new"
                className="rounded-md border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
              >
                Create post
              </Link>
            </div>
            {loading ? (
              <Loader label="Fetching posts..." />
            ) : posts.length === 0 ? (
              <EmptyState
                title="No posts yet"
                description="Start sharing your thoughts by creating your first entry."
                actionLabel="Compose"
                actionHref="/posts/new"
              />
            ) : (
              <div className="mt-6">
                <PostList posts={posts} onDelete={handleDelete} deletingId={deletingId} />
              </div>
            )}
          </div>
        </section>
      </AppShell>
    </ProtectedRoute>
  );
}

