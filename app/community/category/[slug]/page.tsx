"use client";

import PublicLayout from "@/components/Layout/PublicLayout";
import Thread from "@/components/Thread";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { useAuth } from "@/components/AuthGuard";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { Category } from "@/types/Category";
import { Thread as ThreadType } from "@/types/Thread";
import { Hash, MessageCircle, Plus, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { threadServices } from "@/Services/threadServices";

export default function CategoryDiscussion() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug as string;
  const { isAuthenticated } = useAuth();
  const router = useRouter();
  const [category, setCategory] = useState<Category | null>(null);
  const [threads, setThreads] = useState<ThreadType[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (slug) fetchCategoryAndThreads();
  }, [slug]);

  const fetchCategoryAndThreads = async () => {
    try {
      setLoading(true);
      const response = await threadServices.getCategoryWithThreads(slug);
      setCategory(response.category);
      setThreads(response.threads);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch category discussions");
    } finally {
      setLoading(false);
    }
  };

  const handleNewThreadClick = () => {
    if (!isAuthenticated) {
      router.push(`/login?returnTo=${encodeURIComponent(window.location.pathname)}`);
    } else {
      router.push(`/community/category/${slug}/new-thread`);
    }
  };

  if (loading) {
    return (
      <PublicLayout>
        <div className="flex justify-center items-center min-h-screen">
          <LoadingSpinner />
        </div>
      </PublicLayout>
    );
  }

  if (!category) {
    return (
      <PublicLayout>
        <div className="text-center py-20">
          <p className="text-gray-600 mb-4">Category not found</p>
          <Link href="/community" className="text-indigo-600 hover:text-indigo-700">
            Return to Home
          </Link>
        </div>
      </PublicLayout>
    );
  }

  return (
    <PublicLayout>
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <div className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <Breadcrumb
              items={[
                { label: "Categories", href: "/community" },
                { label: category.name, current: true },
              ]}
            />
            <div className="flex items-center justify-between mt-6">
              <div className="flex items-center space-x-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: category.color }}
                >
                  <Hash className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900">{category.name}</h1>
                  <p className="text-gray-600 mt-1">{category.description}</p>
                </div>
              </div>
              <button
                onClick={handleNewThreadClick}
                className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700"
              >
                <Plus className="w-5 h-5 mr-2" /> New Discussion
              </button>
            </div>
          </div>
        </div>

        {/* Threads */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {threads.length === 0 ? (
            <div className="text-center py-20">
              <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No discussions yet</h3>
              <p className="text-gray-600 mb-4">Be the first to start a conversation!</p>
              <button
                onClick={handleNewThreadClick}
                className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
              >
                <Plus className="w-5 h-5 mr-2" /> Start Discussion
              </button>
            </div>
          ) : (
            <div className="divide-y divide-gray-200 bg-white rounded-lg shadow-sm border">
              {threads.map((thread) => (
                <Thread key={thread._id} thread={thread} categories={[category]} />
              ))}
            </div>
          )}
        </div>
      </div>
    </PublicLayout>
  );
}
