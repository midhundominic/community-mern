import { Category } from "../Category";
import { User } from "../User";

export interface Thread {
  poll_options: string;
  thread_count: number;
  _id: string;
  title: string;
  slug: string;
  content: string;
  category_id: string;
  author_id: string;
  author?: User;
  category?: Category;
  comment_count: number;
  like_count: number;
  view_count: number;
  is_pinned: boolean;
  is_locked: boolean;
  is_flagged: boolean;
  created_at: string;
  updated_at: string;
  last_activity_at: string;
}
