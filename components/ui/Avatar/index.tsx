"use client";

import React, { useEffect, useState } from "react";
import { User as UserIcon } from "lucide-react";

interface AvatarProps {
  avatarPath?: string | null; // full image URL or filename
  fullName?: string | null;
  size?: number;
  useIconFallback?: boolean;
}

export default function Avatar({
  avatarPath,
  fullName,
  size = 40,
  useIconFallback = false,
}: AvatarProps) {
  const [finalAvatar, setFinalAvatar] = useState<string | null>(avatarPath || null);

  // If avatar isn't passed as a prop, try to get from localStorage
  useEffect(() => {
    if (avatarPath) {
      // Cache-busting 
      setFinalAvatar(`${avatarPath}?t=${Date.now()}`);
      localStorage.setItem("avatarUrl", avatarPath);
    } else {
      const storedAvatar = localStorage.getItem("avatarUrl");
      if (storedAvatar) setFinalAvatar(storedAvatar);
    }
  }, [avatarPath]);

  // If avatar URL exists → use it directly
  if (finalAvatar) {
    return (
      <img
        src={finalAvatar}
        alt={fullName || "User"}
        className="rounded-full object-cover"
        style={{ width: size, height: size }}
      />
    );
  }

  // Fallback to user icon (if explicitly requested)
  if (useIconFallback) {
    return (
      <div
        className="bg-indigo-600 rounded-full flex items-center justify-center"
        style={{ width: size, height: size }}
      >
        <UserIcon
          className="text-white"
          style={{ width: size * 0.6, height: size * 0.6 }}
        />
      </div>
    );
  }

  // Otherwise use initials via ui-avatars
  const name = fullName?.trim() || "User";
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    initials
  )}&background=6366f1&color=fff`;

  return (
    <img
      src={src}
      alt={fullName || "User"}
      className="rounded-full object-cover"
      style={{ width: size, height: size }}
    />
  );
}
