"use client";

import React, { useState } from "react";
import AuthGuard from "@/components/AuthGuard";
import { useAuth } from "@/components/AuthGuard";
import Sidebar from "@/components/Layout/Sidebar";
import CommunityHeader from "@/components/Layout/CommunityHeader";
import CommunityHome from "@/components/CommunityHome";

const CommunityPage = () => {
  const { user, signOut } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <AuthGuard requireAuth={true}>
      <div className="min-h-screen bg-gray-50 pt-16">
        <CommunityHeader onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <div className="flex">
          <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

          <main className="flex-1 lg:ml-80">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <CommunityHome />
            </div>
          </main>

          {/* <button
                onClick={signOut}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                Sign Out
              </button> */}
        </div>
      </div>
    </AuthGuard>
  );
};

export default CommunityPage;
