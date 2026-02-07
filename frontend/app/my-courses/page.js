"use client";

import React from "react";
import Footer from "@/components/Footer";
import CourseCard from "@/components/CourseCard";
import axios  from "axios"; 
import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";


export default function MyCourses() {
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loading, setLoading] = useState(true);


  useEffect(() => {
    const fetchEnrolledCourses = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          toast.error("Please login to view your courses.");
          setLoading(false);
          return;
        }

        const response = await axios.get(
          `/api/enroll`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setEnrolledCourses(response.data);
      } catch (error) {
        console.error("Error fetching enrolled courses:", error);
        toast.error("Failed to load your courses.");
      } finally {
        setLoading(false);
      }
    };

    fetchEnrolledCourses();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="backdrop-gradient py-20 px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-2">My Courses</h1>
          <p className="text-white/90 text-lg">{enrolledCourses.length} enrolled</p>
        </div>
      </section>
      <section className="py-16 px-8">
        <div className="max-w-6xl mx-auto">
          {enrolledCourses.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-gray-600 text-lg mb-6">You are not enrolled in any courses yet.</p>
              <Link
                href="/courses"
                className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold transition"
              >
                Explore Courses
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {enrolledCourses.map((enrollment) => {
                const course = enrollment.courseId;
                if (!course) return null;
                
                return (
                  <CourseCard
                    key={enrollment._id}
                    course={course}
                    enrollmentId={enrollment._id}
                    actionType="view"
                    showPrice={false}
                  />
                );
              })}
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
}
