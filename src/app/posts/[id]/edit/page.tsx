"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { AppShell } from "@/components/ui/AppShell";
import { PostForm } from "@/components/forms/PostForm";
import { Loader } from "@/components/ui/Loader";
import { usePosts } from "@/hooks/usePosts";
import { Post } from "@/types/post";

export default function EditPostPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { fetchOne, updatePost } = usePosts(false);
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const postId = Number(params?.id);

  useEffect(() => {
    if (!postId || Number.isNaN(postId)) {
      router.replace("/dashboard");
      return;
    }
    fetchOne(postId)
      .then((data) => {
        if (!data) {
          router.replace("/dashboard");
          return;
        }
        setPost(data);
      })
      .finally(() => setLoading(false));
  }, [fetchOne, postId, router]);

  const handleSubmit = async (values: { title: string; body: string; tags?: string[] }) => {
    setSubmitting(true);
    try {
      await updatePost(postId, values);
      router.push("/dashboard");
    } catch {
      // toast already handled inside the hook
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ProtectedRoute>
      <AppShell>
        <div className="max-w-3xl space-y-6 text-slate-900 dark:text-white">
          <div>
            <Link
              href="/dashboard"
              className="text-sm text-slate-600 hover:text-slate-900 dark:text-white/60 dark:hover:text-white"
            >
              ← Back to dashboard
            </Link>
            <h1 className="mt-3 text-3xl font-semibold">Edit Post</h1>
            <p className="text-sm text-slate-600 dark:text-white/70">
              Update your content and save the changes.
            </p>
          </div>
          <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-lg dark:border-white/10 dark:bg-white/5">
            {loading || !post ? (
              <Loader label="Loading post..." />
            ) : (
              <PostForm initialPost={post} submitting={submitting} onSubmit={handleSubmit} />
            )}
          </div>
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}

