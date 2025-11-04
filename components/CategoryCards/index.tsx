"use client";

import { getAllCategories } from "@/Services/categoryServices";
import { Category } from "@/types/Category";
import {
  BookOpen,
  Brain,
  Globe,
  Hash,
  Lightbulb,
  MessageCircle,
  Rocket,
  Target,
  TrendingUp,
  Users,
  Zap,
  FileChartPie,
  UserPlus,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import LoadingSpinner from "../ui/LoadingSpinner";
import Image from "next/image";

export default function CategoryCards() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);


  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      setError(null);
  
      const response = await getAllCategories();
  
      const data = Array.isArray(response?.data)
      ? response.data
      : response?.data?.data || [];

    if (!Array.isArray(data) || data.length === 0) {
      setError("No categories found");
      return;
    }

      const sortedData = data.sort((a: any, b: any) => {
        if (a.name === "Calibr Products") return -1;
        if (b.name === "Calibr Products") return 1;
        return a.name.localeCompare(b.name);
      });
  
      setCategories(sortedData);
    } catch (error) {
      console.error("Error fetching categories:", error);
      toast.error("Error fetching categories");
    } finally {
      setLoading(false);
    }
  };
  

  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "brain":
        return Brain;
      case "book-open":
        return BookOpen;
      case "zap":
        return Zap;
      case "target":
        return Target;
      case "lightbulb":
        return Lightbulb;
      case "rocket":
        return Rocket;
      case "globe":
        return Globe;
      case "product":
        return "product";
      case "filechart":
        return FileChartPie;
      case "userplus":
        return UserPlus;
      default:
        return Hash;
    }
  };

  const getCategoryGradient = (color: string) => {
    switch (color) {
      case "#8b5cf6":
        return "from-purple-500 to-indigo-600";
      case "#10b981":
        return "from-emerald-500 to-teal-600";
      case "#f59e0b":
        return "from-orange-500 to-red-600";
      case "#3b82f6":
        return "from-blue-500 to-cyan-600";
      case "#ef4444":
        return "from-red-500 to-pink-600";
      case "#06b6d4":
        return "from-cyan-500 to-blue-600";
      case "#6366f2":
        return "from-gray-400 to-cyan-600";
      case "#6366f1":
        return "from-blue-800 to-cyan-600";
      default:
        return "from-gray-500 to-gray-600";
    }
  };

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Explore Discussion Categories
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
            Join conversations that matter to your professional growth and the
            future of learning
          </p>
        </div>

        {error && (
          <div className="mb-8 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-yellow-800 text-center">
              {error} - Showing default categories
            </p>
          </div>
        )}

        {loading ? (
          <LoadingSpinner className="py-20" />
        ) : (
            <div
            className={`grid gap-6 ${
              categories.length >= 9 && categories.length <= 11
                ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-center"
                : "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
            }`}
          >
          
            {categories.map((category) => {
              const Icon = getCategoryIcon(category.icon);
              const gradient = getCategoryGradient(category.color);

              return (
                <Link
                  key={category._id}
                  href={`/community/category/${category.slug}`}
                  className="group relative bg-white  rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 overflow-hidden"
                >
                  {/* Gradient Background */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  ></div>

                  <div className="relative p-6 flex flex-col h-full justify-between">
                    {/* Icon */}
                    <div
                      className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4 group-hover:scale-110 transition-transform duration-300 ${
                        Icon === "product"
                          ? ""
                          : `bg-gradient-to-br ${gradient}`
                      }`}
                    >
                      {Icon === "product" ? (
                        <Image
                          src="/calibr.png"
                          alt="Calibr Product"
                          width={56}
                          height={56}
                          className="object-contain"
                        />
                      ) : (
                        <Icon className="w-7 h-7 text-white" />
                      )}
                    </div>

                    {/* Content */}
                    <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors">
                      {category.name.length > 33
                        ? category.name.substring(0, 33) + "..."
                        : category.name}
                    </h3>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                      {category.description.length > 120
                        ? category.description.substring(0, 120) + "..."
                        : category.description}
                    </p>

                    {/* Stats */}
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center">
                        <MessageCircle className="w-4 h-4 mr-1" />
                        <span>{category.thread_count} discussions</span>
                      </div>
                      <div className="flex items-center">
                        <TrendingUp className="w-4 h-4 mr-1" />
                        <span>Active</span>
                      </div>
                    </div>

                    {/* Hover Arrow */}
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-8 h-8 bg-white rounded-full shadow-lg flex items-center justify-center">
                        <svg
                          className="w-4 h-4 text-gray-600"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {/* Bottom accent line */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${gradient} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300`}
                  ></div>
                </Link>
              );
            })}
          </div>
        )}

        {/* Call to Action */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center space-x-4 text-gray-600">
            <div className="flex items-center">
              <Users className="w-5 h-5 mr-2 text-indigo-600" />
              <span className="font-medium">1,200+ active members</span>
            </div>
            <span className="text-gray-400">•</span>
            <div className="flex items-center">
              <MessageCircle className="w-5 h-5 mr-2 text-green-600" />
              <span className="font-medium">100+ discussions this week</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
