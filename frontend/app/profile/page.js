"use client";

import React, { useEffect, useState } from "react";
import Footer from "@/components/Footer";
import useAuthStore from "@/store/authStore";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Edit, GraduationCap, CheckCircle, ClipboardList } from "lucide-react";

export default function Profile() {
  const { isLoggedIn, userData } = useAuthStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !isLoggedIn) {
      router.push("/login");
    }
  }, [mounted, isLoggedIn, router]);

  if (!mounted || !userData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-pulse text-gray-500">Loading...</div>
      </div>
    );
  }

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="backdrop-gradient py-16 px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-4">My Profile</h1>
          <p className="text-white/90 text-lg">
            Manage your account information and settings
          </p>
        </div>
      </section>

      {/* Profile Content */}
      <section className="py-16 px-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {/* Profile Card */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              {/* Profile Picture */}
              <div className="flex-shrink-0">
                {userData.profilePicture ? (
                  <img
                    src={userData.profilePicture}
                    alt={userData.name}
                    className="w-32 h-32 rounded-full object-cover border-4 border-indigo-500 shadow-lg"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 border-4 border-indigo-500 shadow-lg flex items-center justify-center">
                    <span className="text-white font-bold text-5xl">
                      {userData.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                )}
              </div>

              {/* User Info */}
              <div className="flex-1 text-center md:text-left">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  {userData.name}
                </h2>
                <p className="text-gray-600 text-lg mb-4">{userData.email}</p>

                {/* Role Badge */}
                <div className="inline-flex items-center gap-2 mb-4">
                  {userData.role === "admin" && (
                    <span className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full text-sm font-semibold shadow-md">
                      👑 Admin
                    </span>
                  )}
                  {userData.role === "instructor" && (
                    <span className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-full text-sm font-semibold shadow-md">
                      🎓 Instructor
                    </span>
                  )}
                  {(!userData.role || userData.role === "user") && (
                    <span className="px-4 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-full text-sm font-semibold shadow-md">
                      👤 Student
                    </span>
                  )}
                </div>

                {/* Edit Profile Button */}
                <div>
                  <Link
                    href="/settings"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-md transform hover:scale-105"
                  >
                    <Edit className="h-5 w-5" />
                    Edit Profile
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Account Details */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Account Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <p className="text-sm text-gray-500 font-medium">Full Name</p>
                <p className="text-lg text-gray-900">{userData.name}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-gray-500 font-medium">
                  Email Address
                </p>
                <p className="text-lg text-gray-900">{userData.email}</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-gray-500 font-medium">Age</p>
                <p className="text-lg text-gray-900">
                  {userData.age || "Not specified"}
                </p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-gray-500 font-medium">
                  Member Since
                </p>
                <p className="text-lg text-gray-900">
                  {formatDate(userData.createdAt)}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-1">0</h4>
              <p className="text-gray-600">Enrolled Courses</p>
              <Link
                href="/my-courses"
                className="text-indigo-600 hover:text-indigo-700 font-medium text-sm mt-2 inline-block"
              >
                View Courses →
              </Link>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-1">0</h4>
              <p className="text-gray-600">Completed</p>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <ClipboardList className="h-8 w-8 text-white" />
              </div>
              <h4 className="text-2xl font-bold text-gray-900 mb-1">0</h4>
              <p className="text-gray-600">In Progress</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
