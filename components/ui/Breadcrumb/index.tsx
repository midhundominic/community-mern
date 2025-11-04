import { useAuth } from "@/components/AuthGuard";
import { ChevronRight, Home } from "lucide-react";
import Link from "next/link";

interface BreadcrumbItem {
  label: string;
  href?: string;
  current?: boolean;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export default function Breadcrumb({ items, className = "" }: BreadcrumbProps) {
  const { isAuthenticated } = useAuth();
  return (
    <nav
      className={`flex items-center space-x-2 text-sm text-gray-600 ${className}`}
      aria-label="Breadcrumb"
    >
      <ol className="flex items-center space-x-1 sm:space-x-2 overflow-hidden w-full">
        <li className="flex items-center flex-shrink-0">
          <Link
            href={isAuthenticated ? "/community" : "/"}
            className="text-gray-500 hover:text-indigo-600 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span className="sr-only">Home</span>
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={index} className="flex items-center min-w-0 flex-shrink">
            <ChevronRight className="w-4 h-4 text-gray-400 mx-1 sm:mx-2 flex-shrink-0" />
            {item.current ? (
              <span
                className="text-gray-400 font-medium truncate max-w-[120px] sm:max-w-[200px] md:max-w-[300px] lg:max-w-[400px]"
                aria-current="page"
                title={item.label}
              >
                {item.label}
              </span>
            ) : (
              <Link
                href={item.href!}
                className="text-gray-500 hover:text-indigo-600 transition-colors truncate max-w-[80px] sm:max-w-[120px] md:max-w-[150px] lg:max-w-[200px]"
                title={item.label}
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
