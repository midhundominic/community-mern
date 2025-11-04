"use client";

import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { Category } from "@/types/Category";
import { Thread } from "@/types/Thread";
import { Clock, Eye, MessageCircle, Pin, Plus, TrendingUp } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import Avatar from "../ui/Avatar";
import { useRouter } from "next/navigation";
import { threadServices } from "@/Services/threadServices";
import { getAllCategories } from "@/Services/categoryServices";

export default function CommunityHome() {
  const [threads, setThreads] = useState<Thread[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    try {
      const { threads, categories } = await threadServices.getHomeData();
  
      const sortedCategories = (categories || []).sort((a, b) => {
        if (a.name === "Calibr Products") return -1;
        if (b.name === "Calibr Products") return 1;
        return a.name.localeCompare(b.name);
      });
  
      setThreads(threads || []);
      setCategories(sortedCategories);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60 * 60)
    );

    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
    return `${Math.floor(diffInHours / 168)}w ago`;
  };

  return (
    <>
      {loading ? (
        <LoadingSpinner className="py-20" />
      ) : (
        <div className="space-y-8 px-4 md:px-0">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                Community Discussions
              </h1>
              <p className="text-gray-600 mt-1 md:mt-2 text-sm md:text-base">
                Connect, share knowledge, and learn from fellow L&D
                professionals
              </p>
            </div>
            <Link
              href="/community/new-thread"
              className="inline-flex items-center justify-center px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors w-full md:w-auto"
            >
              <Plus className="w-5 h-5 mr-2" />
              New Thread
            </Link>
          </div>

          {/* Categories Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category) => (
              <Link
                key={category._id}
                href={`/community/category/${category.slug}`}
                className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-200"
              >
                <div className="flex items-center mb-3">
                  <div
                    className="w-3 h-3 rounded-full mr-3"
                    style={{ backgroundColor: category.color }}
                  />
                  <h3 className="text-lg font-semibold text-gray-900">
                    {category.name}
                  </h3>
                </div>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {category.description}
                </p>
                <div className="flex items-center text-sm text-gray-500">
                  <MessageCircle className="w-4 h-4 mr-1" />
                  <span>{category.thread_count} threads</span>
                </div>
              </Link>
            ))}
          </div>

          {/* Recent Threads */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">
                  Recent Discussions
                </h2>
                <div className="flex items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    <span>Trending</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="divide-y divide-gray-200">
              {threads.map((thread) => (
                <div
                  key={thread._id}
                  onClick={() =>
                    router.push(
                      `/community/category/${thread.category?.slug}/${thread.slug}`
                    )
                  }
                  className="block px-6 py-4 hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <div className="flex items-start space-x-4">
                    <Avatar
                      avatarPath={thread.author?.avatarUrl}
                      fullName={thread.author?.fullName}
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        {thread.is_pinned && (
                          <Pin className="w-4 h-4 text-indigo-600" />
                        )}
                        <p className="text-lg font-semibold text-gray-900 hover:text-indigo-600 transition-colors line-clamp-2">
                          {thread.title}
                        </p>
                      </div>

                      {thread.poll_options?.length > 0 && (
                        <p className="text-indigo-600 text-sm font-medium mb-2">
                          📊 This thread is a poll
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-gray-500 mb-2">
                        <span className="truncate max-w-[150px] sm:max-w-none">
                          {thread.author?.fullName}
                        </span>
                        <span className="hidden sm:inline">•</span>
                        <Link
                          href={`/community/category/${thread.category?.slug}`}
                          onClick={(e) => e.stopPropagation()}
                          className="hover:text-indigo-600 transition-colors"
                          style={{ color: thread.category?.color }}
                        >
                          {thread.category?.name}
                        </Link>
                        <span className="hidden sm:inline">•</span>
                        <div className="flex items-center">
                          <Clock className="w-3 h-3 mr-1 shrink-0" />
                          <span className="truncate max-w-[100px] sm:max-w-none">
                            {formatTimeAgo(thread.last_activity_at)}
                          </span>
                        </div>
                      </div>

                      {thread.content && thread.content.trim() !== "" && (
                        <p className="text-gray-600 line-clamp-2 mb-3">
                          {thread.content
                            .replace(/<[^>]*>/g, "")
                            .substring(0, 200)}
                          ...
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500">
                        <div className="flex items-center">
                          <MessageCircle className="w-4 h-4 mr-1" />
                          <span>{thread.comment_count} replies</span>
                        </div>
                        <div className="flex items-center">
                          <Eye className="w-4 h-4 mr-1" />
                          <span>{thread.view_count} views</span>
                        </div>
                        <div className="flex items-center">
                          <TrendingUp className="w-4 h-4 mr-1" />
                          <span>{thread.like_count} likes</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
