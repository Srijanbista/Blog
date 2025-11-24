"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { AppShell } from "@/components/ui/AppShell";
import { PostForm } from "@/components/forms/PostForm";
import { usePosts } from "@/hooks/usePosts";

export default function NewPostPage() {
  const router = useRouter();
  const { createPost } = usePosts(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (values: { title: string; body: string; tags?: string[] }) => {
    setSubmitting(true);
    try {
      await createPost(values);
      router.push("/dashboard");
    } catch {
      // errors are surfaced via toast in the hook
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
            <h1 className="mt-3 text-3xl font-semibold text-white">New Post</h1>
            <p className="text-sm text-slate-600 dark:text-white/70">
              Fill in the details below to publish a new story.
            </p>
          </div>
          <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-lg dark:border-white/10 dark:bg-white/5">
            <PostForm submitting={submitting} onSubmit={handleSubmit} />
          </div>
        </div>
      </AppShell>
    </ProtectedRoute>
  );
}

