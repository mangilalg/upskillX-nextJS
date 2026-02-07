"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import Link from "next/link";
import { toast } from "react-toastify";
import Footer from "@/components/Footer";
import { useRouter } from "next/navigation";

const API_URI = process.env.NEXT_PUBLIC_API_URI;

export default function EnrollCourses() {
  const router = useRouter();
  const params = useParams();

  // Fix: Handle params safely in App Router
  const cid = Array.isArray(params?.cid) ? params.cid[0] : params?.cid;
  console.log("Course ID from URL:", cid);

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!cid) return;

    let isMounted = true; // Prevent state updates after unmount

    async function getCourseData() {
      try {
        const token = localStorage.getItem("token");
        const headers = token ? { Authorization: `Bearer ${token}` } : {};

        // Use Next.js API route instead of direct backend call
        const res = await axios.get(`/api/courses/${cid}`, { headers });

        if (isMounted) {
          setCourse(res.data);
        }
      } catch (error) {
        console.error("Failed to fetch course:", error);
        if (isMounted) {
          toast.error("Failed to load course details.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    getCourseData();

    return () => {
      isMounted = false; // Cleanup
    };
  }, [cid]);

  const handleEnroll = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      toast.error("Please login to enroll in the course.");
      router.push("/login");
      return;
    }

    // Fix: Handle missing user safely
    const userData = localStorage.getItem("user");
    if (!userData) {
      toast.error("Please login again.");
      router.push("/login");
      return;
    }

    try {
      const user = JSON.parse(userData);
      const headers = { Authorization: `Bearer ${token}` };

      // Call enrollment API
      const res = await axios.post(
        `/api/enroll`,
        { userId: user._id, courseId: cid },
        { headers },
      );

      if (res.data.message || res.data.enrollment) {
        toast.success(
          res.data.message || "Successfully enrolled in the course!",
        );
        router.push("/my-courses");
      }
    } catch (error) {
      console.error("Failed to enroll in course:", error);
      console.log("📌 Error status:", error.response?.status);
      console.log("📌 Error data:", error.response?.data);

      // Fix: Better error handling
      if (error.response?.status === 401) {
        toast.error("Session expired. Please login again.");
        router.push("/login");
      } else if (
        error.response?.status === 400 &&
        error.response?.data?.alreadyEnrolled
      ) {
        console.log("🔴 DUPLICATE ENROLLMENT - Showing toast");
        toast.error(
          error.response.data.message ||
            "You are already enrolled in this course!",
        );
      } else if (error.response?.status === 409) {
        toast.info("You are already enrolled in this course.");
      } else if (error.response?.data?.message) {
        toast.error(error.response.data.message);
      } else {
        toast.error(error.response?.data?.message || "Enrollment failed.");
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">
            Course Not Found
          </h2>
          <Link
            href="/courses"
            className="text-indigo-600 hover:text-indigo-800"
          >
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gray-50">
      {/* Course Header */}
      <section className="backdrop-gradient py-20 px-8">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/courses"
            className="inline-flex items-center text-white/90 hover:text-white mb-6 transition-colors"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Courses
          </Link>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
                {course.name}
              </h1>
              <p className="text-white/90 text-lg mb-6 leading-relaxed">
                {course.description}
              </p>

              <div className="flex flex-wrap gap-3 mb-6">
                {course.duration && (
                  <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium flex items-center">
                    <svg
                      className="w-4 h-4 mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    {course.duration}
                  </span>
                )}
                {course.category && (
                  <span className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-medium capitalize">
                    {course.category}
                  </span>
                )}
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-bold text-white">
                  ${course.price}
                </span>
                <span className="text-white/80 text-lg">one-time payment</span>
              </div>
            </div>

            {course.poster && (
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={course.poster}
                  alt={course.name}
                  className="w-full h-80 object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-16 px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* About This Course */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  About This Course
                </h2>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  {course.description}
                </p>

                <div className="border-t pt-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">
                    What You'll Learn
                  </h3>
                  <ul className="grid md:grid-cols-2 gap-3">
                    <li className="flex items-start">
                      <svg
                        className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="text-gray-700">
                        Master core concepts
                      </span>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="text-gray-700">
                        Build real-world projects
                      </span>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="text-gray-700">
                        Industry best practices
                      </span>
                    </li>
                    <li className="flex items-start">
                      <svg
                        className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      <span className="text-gray-700">
                        Certificate of completion
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Course Features */}
              <div className="bg-white rounded-2xl shadow-lg p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Course Features
                </h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex items-start">
                    <div className="bg-indigo-100 rounded-lg p-3 mr-4">
                      <svg
                        className="w-6 h-6 text-indigo-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">
                        Video Lectures
                      </h3>
                      <p className="text-gray-600 text-sm">
                        High-quality video content
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-indigo-100 rounded-lg p-3 mr-4">
                      <svg
                        className="w-6 h-6 text-indigo-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">
                        Resources
                      </h3>
                      <p className="text-gray-600 text-sm">
                        Downloadable materials
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-indigo-100 rounded-lg p-3 mr-4">
                      <svg
                        className="w-6 h-6 text-indigo-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">
                        Lifetime Access
                      </h3>
                      <p className="text-gray-600 text-sm">
                        Learn at your own pace
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="bg-indigo-100 rounded-lg p-3 mr-4">
                      <svg
                        className="w-6 h-6 text-indigo-600"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 mb-1">
                        Certificate
                      </h3>
                      <p className="text-gray-600 text-sm">Upon completion</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar - Enrollment Card */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-xl p-8 lg:sticky lg:top-24">
                <div className="text-center mb-6">
                  <p className="text-gray-600 text-sm mb-2">Course Price</p>
                  <p className="text-5xl font-bold text-indigo-600 mb-2">
                    ${course.price}
                  </p>
                  <p className="text-gray-500 text-sm">One-time payment</p>
                </div>

                <button
                  onClick={handleEnroll}
                  className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-4 px-6 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95 mb-4 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Enroll Now
                </button>

                <p className="text-center text-gray-500 text-sm mb-6">
                  30-day money-back guarantee
                </p>

                <div className="border-t pt-6 space-y-3">
                  <h3 className="font-bold text-gray-900 mb-4">
                    This course includes:
                  </h3>

                  <div className="flex items-center text-gray-700">
                    <svg
                      className="w-5 h-5 text-indigo-600 mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-sm">Lifetime access</span>
                  </div>

                  <div className="flex items-center text-gray-700">
                    <svg
                      className="w-5 h-5 text-indigo-600 mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-sm">Mobile & desktop access</span>
                  </div>

                  <div className="flex items-center text-gray-700">
                    <svg
                      className="w-5 h-5 text-indigo-600 mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-sm">Certificate of completion</span>
                  </div>

                  <div className="flex items-center text-gray-700">
                    <svg
                      className="w-5 h-5 text-indigo-600 mr-3"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    <span className="text-sm">Downloadable resources</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
