"use client";

import React from "react";

interface PaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  className?: string;
}

function Pagination({ page, totalPages, onChange, className }: PaginationProps) {
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const maxNumbersToShow = 5;
    if (totalPages <= maxNumbersToShow) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }
    const start = Math.max(2, page - 1);
    const end = Math.min(totalPages - 1, page + 1);
    pages.push(1);
    if (start > 2) pages.push("...");
    for (let i = start; i <= end; i++) pages.push(i);
    if (end < totalPages - 1) pages.push("...");
    pages.push(totalPages);
    return pages;
  };

  return (
    <div className={`px-6 py-4 border-t border-gray-200 ${className || ""}`}>
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-500">
          Page {page} of {Math.max(1, totalPages)}
        </div>
        <div className="inline-flex items-center space-x-1">
          <button
            onClick={() => onChange(page - 1)}
            disabled={page === 1}
            className={`px-3 py-2 rounded-lg border text-sm ${
              page === 1
                ? "text-gray-300 border-gray-200 cursor-not-allowed"
                : "text-gray-700 hover:bg-gray-50 border-gray-200"
            }`}
          >
            Previous
          </button>
          {getPageNumbers().map((p, idx) =>
            typeof p === "number" ? (
              <button
                key={`p-${p}-${idx}`}
                onClick={() => onChange(p)}
                className={`w-9 h-9 rounded-lg border text-sm ${
                  p === page
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "text-gray-700 hover:bg-gray-50 border-gray-200"
                }`}
              >
                {p}
              </button>
            ) : (
              <span key={`dots-${idx}`} className="px-2 text-gray-400 select-none">
                {p}
              </span>
            )
          )}
          <button
            onClick={() => onChange(page + 1)}
            disabled={page === totalPages}
            className={`px-3 py-2 rounded-lg border text-sm ${
              page === totalPages
                ? "text-gray-300 border-gray-200 cursor-not-allowed"
                : "text-gray-700 hover:bg-gray-50 border-gray-200"
            }`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default Pagination;


