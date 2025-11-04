"use client";

import { Category } from "@/types/Category";
import {
  Clock,
  Hash,
  Home,
  Plus,
  Star,
  TrendingUp,
  Trophy,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { getAllCategories } from "@/Services/categoryServices";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const pathname = usePathname();
  const router = useRouter();
  const [showTopContributors, setShowTopContributors] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await getAllCategories();
        const res = response.data;
        setCategories(res);
      } catch (error) {
        console.error("Error fetching categories:", error);
        toast.error("Something went wrong while fetching categories");
      }
    };
    fetchCategories();
  }, []);

  const navigation = [
    { name: "Home", href: "/community", icon: Home },
    { name: "Trending", href: "/community/trending", icon: TrendingUp },
    { name: "Recent", href: "/community/recent", icon: Clock },
    { name: "My Posts", href: "/community/my-posts", icon: Star },
  ];

  const isActive = (href: string) => {
    if (href === "/community") {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-gray-600 bg-opacity-75 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 top-14 left-0 z-50 w-64 lg:w-80 bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200 lg:hidden">
          <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex flex-col h-[calc(100vh-64px)] overflow-auto">
          <nav className="flex-1 px-4 py-6 space-y-1">
            {/* Main Navigation */}
            <div className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => {
                      onClose();
                    }}
                    className={`
                      flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors
                      ${
                        isActive(item.href)
                          ? "bg-indigo-100 text-indigo-700"
                          : "text-gray-700 hover:bg-gray-100"
                      }
                    `}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {item.name}
                  </Link>
                );
              })}
              {/* Top Contributors */}
              <button
                onClick={() => setShowTopContributors((v) => !v)}
                className={`
                  w-full text-left flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors
                  ${
                    showTopContributors
                      ? "bg-indigo-100 text-indigo-700"
                      : "text-gray-700 hover:bg-gray-100"
                  }
                `}
              >
                <Trophy className="w-5 h-5 mr-3 text-amber-500" />
                Top Contributors
              </button>
            </div>

            {showTopContributors && (
              <div className="mt-2 ml-2 space-y-1">
                {[
                  { key: "month", label: "This Month" },
                  { key: "quarter", label: "This Quarter" },
                  { key: "year", label: "This Year" },
                  { key: "overall", label: "Overall" },
                ].map((p) => (
                  <button
                    key={p.key}
                    onClick={() => {
                      router.push(
                        "/community/top-contributors?period=" + p.key
                      );
                      onClose();
                    }}
                    className="w-full text-left px-3 py-1.5 text-sm rounded-lg text-gray-700 hover:bg-gray-100"
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            )}

            {/* Categories */}
            <div className="pt-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  Categories
                </h3>
                <Link
                  href="/community/new-thread"
                  className="p-1 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded"
                >
                  <Plus className="w-4 h-4" />
                </Link>
              </div>

              <div className="space-y-1">
                {categories.map((category) => (
                  <Link
                    key={category._id}
                    href={`/community/category/${category.slug}`}
                    onClick={() => {
                      onClose();
                    }}
                    className={`
                      flex items-center px-3 py-2 text-sm rounded-lg transition-colors group
                      ${
                        pathname.includes(`/category/${category.slug}`)
                          ? "bg-indigo-100 text-indigo-700"
                          : "text-gray-700 hover:bg-gray-100"
                      }
                    `}
                  >
                    <Hash
                      className="w-4 h-4 mr-3 flex-shrink-0"
                      style={{ color: category.color }}
                    />
                    <span className="truncate">{category.name}</span>
                    <span className="ml-auto text-xs text-gray-500 group-hover:text-gray-700">
                      {category.thread_count}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              Powered by{" "}
              <a
                href="https://calibr.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-indigo-600 hover:text-indigo-700"
              >
                Calibr.AI
              </a>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
