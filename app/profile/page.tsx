"use client";

import { useState, useEffect, useRef } from "react";
import { profileServices } from "@/Services/profileServices";
import Avatar from "@/components/ui/Avatar";
import { User as UserType } from "@/types/User";
import { ArrowLeft, Camera } from "lucide-react";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import toast from "react-hot-toast";

export default function ProfilePage() {
  const [formData, setFormData] = useState<UserType | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await profileServices.getProfile();
        setFormData(res.user);
      } catch (err) {
        console.error("Error fetching profile:", err);
        toast.error("Failed to load profile");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    if (!formData) return;
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAvatarUpload = async (file: File) => {
    try {
      toast.loading("Uploading image...");

      const res = await profileServices.uploadProfileImage(file);

      if (res.success && res.avatarUrl) {
        const updatedUrl = `${res.avatarUrl}?t=${Date.now()}`;
        setFormData((prev) =>
          prev ? { ...prev, avatarUrl: updatedUrl } : prev
        );

        toast.dismiss();
        toast.success("Profile image updated!");
      } else {
        toast.dismiss();
        toast.error("Failed to upload image");
      }
    } catch (err) {
      toast.dismiss();
      toast.error("Error uploading image");
      console.error(err);
    }
  };

  const handleSave = async () => {
    if (!formData) return;
    setSaving(true);
    try {
      const res = await profileServices.updateProfile({
        fullName: formData.fullName,
        jobTitle: formData.jobTitle,
        company: formData.company,
        linkedinUrl: formData.linkedinUrl,
        bio: formData.bio,
      });
      setFormData(res.user);
      toast.success("Profile updated!");
      setIsEditing(false);
    } catch (err) {
      console.error("Error updating profile:", err);
      toast.error("Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !formData) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-500">
        <LoadingSpinner className="py-20" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      <button
        onClick={() => window.history.back()}
        className="flex items-center text-sm text-gray-600 hover:text-black mb-4"
      >
        <ArrowLeft /> Back to Community
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10">
        <div className="bg-white shadow rounded-lg p-6 flex flex-col items-center pt-10 relative">
          {/* Avatar with camera icon overlay */}
          <div className="relative">
            <Avatar
              avatarPath={formData.avatarUrl ?? null}
              fullName={formData.fullName ?? "User"}
              size={80}
            />
            {/* {isEditing && ( */}
            <>
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute bottom-0 right-0 bg-blue-600 p-1.5 rounded-full shadow-md hover:bg-blue-700"
              >
                <Camera className="text-white w-4 h-4" />
              </button>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files?.[0]) {
                    handleAvatarUpload(e.target.files[0]);
                  }
                }}
              />
            </>
            {/* )} */}
          </div>

          <h2 className="text-xl font-semibold mt-3 text-black">
            {formData.fullName}
          </h2>
          <p className="text-sm text-gray-600">{formData.jobTitle}</p>
          <p className="text-sm text-gray-500">{formData.company}</p>
          <p className="text-sm text-gray-500 mt-2">{formData.email}</p>

          {formData.linkedinUrl && (
            <a
              href={formData.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline mt-1 text-sm"
            >
              LinkedIn Profile
            </a>
          )}

          <div className="mt-4 flex gap-3 pt-10">
            {isEditing ? (
              <>
                <button
                  onClick={() => {
                    setIsEditing(false);
                  }}
                  className="px-4 py-2 rounded-md border border-gray-300 text-gray-700"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="px-4 py-2 rounded-md bg-black text-white hover:bg-gray-800 disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save"}
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 rounded-md bg-black text-white hover:bg-gray-800"
              >
                Edit Profile
              </button>
            )}
          </div>
        </div>

        {/* Profile Info */}
        <div className="md:col-span-2 bg-white shadow rounded-lg p-6">
          <h3 className="text-2xl font-semibold mb-4 text-black">
            Profile Information
          </h3>
          <h4 className="text-sm font-semibold mb-4 text-gray-400">
            Manage your account details and professional information
          </h4>

          {/* Existing form fields unchanged */}
          <div className="space-y-4">
            {/* Full Name + Email */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-black">
                  Full Name
                </label>
                <input
                  type="text"
                  name="full_name"
                  value={formData.fullName || ""}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className={`mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-black focus:ring-black ${
                    !isEditing
                      ? "bg-gray-50 text-gray-700 cursor-not-allowed"
                      : "bg-white"
                  }`}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-black">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  disabled
                  className="mt-1 block w-full rounded-md border border-gray-200 px-3 py-2 text-sm bg-gray-50 text-gray-700 cursor-not-allowed"
                />
              </div>
            </div>

            {/* Job Title + Company */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-black">
                  Job Title
                </label>
                <input
                  type="text"
                  name="jobTitle"
                  value={formData.jobTitle || ""}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className={`mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-black focus:ring-black ${
                    !isEditing
                      ? "bg-gray-50 text-gray-700 cursor-not-allowed"
                      : "bg-white"
                  }`}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-black">
                  Company
                </label>
                <input
                  type="text"
                  name="company"
                  value={formData.company || ""}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className={`mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-black focus:ring-black ${
                    !isEditing
                      ? "bg-gray-50 text-gray-700 cursor-not-allowed"
                      : "bg-white"
                  }`}
                />
              </div>
            </div>

            {/* LinkedIn */}
            <div>
              <label className="block text-sm font-medium text-black">
                LinkedIn URL
              </label>
              <input
                type="url"
                name="linkedin_url"
                value={formData.linkedinUrl || ""}
                onChange={handleChange}
                disabled={!isEditing}
                className={`mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-black focus:ring-black ${
                  !isEditing
                    ? "bg-gray-50 text-gray-700 cursor-not-allowed"
                    : "bg-white"
                }`}
              />
            </div>

            {/* Bio */}
            <div>
              <label className="block text-sm font-medium text-black">
                Bio
              </label>
              <textarea
                name="bio"
                rows={3}
                value={formData.bio || ""}
                onChange={handleChange}
                disabled={!isEditing}
                className={`mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-black focus:ring-black ${
                  !isEditing
                    ? "bg-gray-50 text-gray-700 cursor-not-allowed"
                    : "bg-white"
                }`}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
