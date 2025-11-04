"use client";

import React, { useState } from "react";
import {
  X,
  Mail,
  CheckCircle,
  AlertCircle,
  User,
  Building,
  Linkedin,
  Briefcase,
  Clock,
  Heart,
} from "lucide-react";
import toast from "react-hot-toast";
// import { signInWithLinkedIn } from "@/lib/linkedin";

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  jobTitle: string;
  company: string;
  linkedIn: string;
  experience: string;
  interests: string;
}

export default function JoinModal({ isOpen, onClose }: JoinModalProps) {
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    jobTitle: "",
    company: "",
    linkedIn: "",
    experience: "",
    interests: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleLinkedInLogin = async () => {
    // try {
    //   await signInWithLinkedIn();
    // } catch (error) {
    //   console.error("Login error:", error);
    //   toast.error("Failed to sign in with LinkedIn. Please try again.");
    // }
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    // Basic validation
    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !formData.email.trim() ||
      !formData.linkedIn.trim()
    ) {
      setError(
        "Please fill in all required fields including LinkedIn profile."
      );
      setIsSubmitting(false);
      return;
    }

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setIsSuccess(true);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        jobTitle: "",
        company: "",
        linkedIn: "",
        experience: "",
        interests: "",
      });
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsSuccess(false);
    setError("");
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      jobTitle: "",
      company: "",
      linkedIn: "",
      experience: "",
      interests: "",
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center px-4 pt-4 pb-20 text-center sm:block sm:p-0">
        <div
          className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          onClick={handleClose}
        />

        <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full sm:p-6">
          <div className="absolute top-0 right-0 pt-4 pr-4">
            <button
              type="button"
              className="bg-white rounded-md text-gray-400 hover:text-gray-500 focus:outline-none transition-colors p-2"
              onClick={handleClose}
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {!isSuccess ? (
            <div>
              <div className="sm:flex sm:items-start mb-4 sm:mb-6">
                <div className="mx-auto flex-shrink-0 flex items-center justify-center h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-indigo-100 sm:mx-0">
                  <Mail className="h-5 w-5 sm:h-6 sm:w-6 text-indigo-600" />
                </div>
                <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                  <h3 className="text-lg sm:text-xl leading-6 font-semibold text-gray-900">
                    Join The Future of Learning Community
                  </h3>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500 px-4 sm:px-0">
                      Complete your profile to join our community of L&D
                      professionals and Instructional Designers.
                    </p>
                  </div>
                </div>
              </div>

              {/* LinkedIn Login Option */}
              <div className="mb-6">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300" />
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-2 bg-white text-gray-500">
                      Or continue with
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleLinkedInLogin}
                  className="mt-4 w-full flex items-center justify-center px-6 py-3 bg-[#0077B5] text-white font-semibold rounded-lg hover:bg-[#005885] transition-colors shadow-lg hover:shadow-xl"
                >
                  <Linkedin className="w-5 h-5 mr-3" />
                  Continue with LinkedIn
                </button>

                <p className="mt-3 text-center text-sm text-gray-500">
                  Quick signup with your LinkedIn profile
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                {/* Name Fields */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label
                      htmlFor="firstName"
                      className="flex items-center text-sm font-medium text-gray-700 mb-2"
                    >
                      <User className="w-4 h-4 mr-2 text-gray-400" />
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      value={formData.firstName}
                      onChange={(e) =>
                        handleInputChange("firstName", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                      placeholder="John"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="lastName"
                      className="flex items-center text-sm font-medium text-gray-700 mb-2"
                    >
                      <User className="w-4 h-4 mr-2 text-gray-400" />
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      value={formData.lastName}
                      onChange={(e) =>
                        handleInputChange("lastName", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                      placeholder="Doe"
                      required
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="flex items-center text-sm font-medium text-gray-700 mb-2"
                  >
                    <Mail className="w-4 h-4 mr-2 text-gray-400" />
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                    placeholder="john.doe@company.com"
                    required
                  />
                </div>

                {/* Job Title and Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div>
                    <label
                      htmlFor="jobTitle"
                      className="flex items-center text-sm font-medium text-gray-700 mb-2"
                    >
                      <Briefcase className="w-4 h-4 mr-2 text-gray-400" />
                      Job Title
                    </label>
                    <select
                      id="jobTitle"
                      value={formData.jobTitle}
                      onChange={(e) =>
                        handleInputChange("jobTitle", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                    >
                      <option value="">Select your job title</option>
                      <option value="L&D Manager">L&D Manager</option>
                      <option value="Senior L&D Manager">
                        Senior L&D Manager
                      </option>
                      <option value="L&D Director">L&D Director</option>
                      <option value="VP of Learning">VP of Learning</option>
                      <option value="Chief Learning Officer">
                        Chief Learning Officer
                      </option>
                      <option value="Instructional Designer">
                        Instructional Designer
                      </option>
                      <option value="Senior Instructional Designer">
                        Senior Instructional Designer
                      </option>
                      <option value="Lead Instructional Designer">
                        Lead Instructional Designer
                      </option>
                      <option value="Instructional Design Manager">
                        Instructional Design Manager
                      </option>
                      <option value="Learning Experience Designer">
                        Learning Experience Designer
                      </option>
                      <option value="Corporate Trainer">
                        Corporate Trainer
                      </option>
                      <option value="Senior Corporate Trainer">
                        Senior Corporate Trainer
                      </option>
                      <option value="Training Manager">Training Manager</option>
                      <option value="Training Director">
                        Training Director
                      </option>
                      <option value="Learning Consultant">
                        Learning Consultant
                      </option>
                      <option value="Senior Learning Consultant">
                        Senior Learning Consultant
                      </option>
                      <option value="Learning Technology Specialist">
                        Learning Technology Specialist
                      </option>
                      <option value="Learning Technology Manager">
                        Learning Technology Manager
                      </option>
                      <option value="eLearning Developer">
                        eLearning Developer
                      </option>
                      <option value="Senior eLearning Developer">
                        Senior eLearning Developer
                      </option>
                      <option value="Learning Content Developer">
                        Learning Content Developer
                      </option>
                      <option value="Curriculum Designer">
                        Curriculum Designer
                      </option>
                      <option value="Learning Analyst">Learning Analyst</option>
                      <option value="Learning Operations Manager">
                        Learning Operations Manager
                      </option>
                      <option value="Talent Development Manager">
                        Talent Development Manager
                      </option>
                      <option value="Talent Development Specialist">
                        Talent Development Specialist
                      </option>
                      <option value="Performance Consultant">
                        Performance Consultant
                      </option>
                      <option value="Learning Program Manager">
                        Learning Program Manager
                      </option>
                      <option value="Learning Solutions Architect">
                        Learning Solutions Architect
                      </option>
                      <option value="HR Learning Partner">
                        HR Learning Partner
                      </option>
                      <option value="Learning Facilitator">
                        Learning Facilitator
                      </option>
                      <option value="Learning Coordinator">
                        Learning Coordinator
                      </option>
                      <option value="Others">Others</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="company"
                      className="flex items-center text-sm font-medium text-gray-700 mb-2"
                    >
                      <Building className="w-4 h-4 mr-2 text-gray-400" />
                      Company
                    </label>
                    <input
                      type="text"
                      id="company"
                      value={formData.company}
                      onChange={(e) =>
                        handleInputChange("company", e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                      placeholder="Your Company"
                    />
                  </div>
                </div>

                {/* LinkedIn Profile */}
                <div>
                  <label
                    htmlFor="linkedIn"
                    className="flex items-center text-sm font-medium text-gray-700 mb-2"
                  >
                    <Linkedin className="w-4 h-4 mr-2 text-gray-400" />
                    LinkedIn Profile *
                  </label>
                  <input
                    type="url"
                    id="linkedIn"
                    value={formData.linkedIn}
                    onChange={(e) =>
                      handleInputChange("linkedIn", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                    placeholder="https://linkedin.com/in/yourprofile"
                    required
                  />
                </div>

                {/* Total Experience */}
                <div>
                  <label
                    htmlFor="experience"
                    className="flex items-center text-sm font-medium text-gray-700 mb-2"
                  >
                    <Clock className="w-4 h-4 mr-2 text-gray-400" />
                    Total Experience in L&D
                  </label>
                  <select
                    id="experience"
                    value={formData.experience}
                    onChange={(e) =>
                      handleInputChange("experience", e.target.value)
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                  >
                    <option value="">Select your experience level</option>
                    <option value="0-1 years">0-1 years</option>
                    <option value="2-3 years">2-3 years</option>
                    <option value="4-5 years">4-5 years</option>
                    <option value="6-10 years">6-10 years</option>
                    <option value="10+ years">10+ years</option>
                  </select>
                </div>

                {/* What Interests You */}
                <div>
                  <label
                    htmlFor="interests"
                    className="flex items-center text-sm font-medium text-gray-700 mb-2"
                  >
                    <Heart className="w-4 h-4 mr-2 text-gray-400" />
                    What interests you most about joining this community?
                  </label>
                  <textarea
                    id="interests"
                    value={formData.interests}
                    onChange={(e) =>
                      handleInputChange("interests", e.target.value)
                    }
                    rows={2}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                    placeholder="Tell us what you're hoping to gain from this community..."
                  />
                </div>

                {error && (
                  <div className="flex items-center space-x-2 text-red-600 text-sm bg-red-50 p-3 rounded-md">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-6 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isSubmitting ? "Submitting..." : "Join Community"}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="text-center py-6 sm:py-8">
              <div className="mx-auto flex items-center justify-center h-12 w-12 sm:h-16 sm:w-16 rounded-full bg-green-100 mb-4 sm:mb-6">
                <CheckCircle className="h-6 w-6 sm:h-8 sm:w-8 text-green-600" />
              </div>
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3">
                Welcome to the Community!
              </h3>
              <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 max-w-md mx-auto px-4 sm:px-0">
                Welcome to the community! You can now start connecting with
                fellow L&D professionals, participate in discussions, and share
                your expertise.
              </p>
              <button
                onClick={handleClose}
                className="w-full sm:w-auto px-6 py-3 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors text-sm sm:text-base"
              >
                Get Started
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
