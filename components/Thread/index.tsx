import { Category } from "@/types/Category";
import { Thread as ThreadType } from "@/types/Thread";
import { Clock, Eye, MessageCircle, Pin, TrendingUp } from "lucide-react";
import { useRouter } from "next/navigation";
import Avatar from "../ui/Avatar";

interface Props {
  thread: ThreadType;
  categories: Category[];
}

function Thread({ thread, categories }: Props) {
  const router = useRouter();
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

  const getCategory = (categoryId: string) => {
    const selectedCategory = categories.find((c) => c._id === categoryId);
    return selectedCategory?.slug;
  };

  const handleCardClick = () => {
    router.push(
      `/community/category/${getCategory(thread.category_id)}/${thread.slug}`
    );
  };

  return (
    <div
      key={thread._id}
      className="px-6 py-4 hover:bg-gray-50 transition-colors cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="flex items-start space-x-4">
        <Avatar
          avatarPath={thread.author?.avatarUrl}
          fullName={thread.author?.fullName}
        />

        <div className="flex-1 ">
          <div className="flex items-center space-x-2 mb-1">
            {thread.is_pinned && <Pin className="w-4 h-4 text-indigo-600" />}
            <p className="text-lg font-semibold text-gray-900 line-clamp-2">
              {thread.title || "Untitled Thread"}
            </p>
          </div>
          <div className="flex flex-wrap space-x-4 text-sm text-gray-500 mb-2">
            <div className="flex gap-4">
              <span>•</span>
              <span>{thread.author?.fullName || "Anonymous user"}</span>
            </div>
            {thread.author?.company && (
              <div className="flex gap-4">
                <span>•</span>
                <span>{thread.author?.company}</span>
              </div>
            )}
            <div className="flex gap-4">
              <span>•</span>
              <div className="flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                <span>{formatTimeAgo(thread.last_activity_at)}</span>
              </div>
            </div>
          </div>

          {thread.content && thread.content.trim() !== "" && (
            <p className="text-gray-600 line-clamp-2 mb-3">
              {thread.content.replace(/<[^>]*>/g, "").substring(0, 200)}
              ...
            </p>
          )}

          <div className="flex flex-wrap items-center space-x-6 text-sm text-gray-500">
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
  );
}

export default Thread;
