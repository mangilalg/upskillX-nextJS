"use client";

import React, { useState, useEffect } from "react";
import axios from "axios";
import CourseCard from "@/components/CourseCard";
import { toast } from "react-toastify";
import Footer from "@/components/Footer";
import { Loader2 } from "lucide-react";

export default function Courses() {
  const [card, setCard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getData() {
      try {
        setLoading(true);
        // Use Next.js API route instead of direct backend call
        const res = await axios.get("/api/courses");
        setCard(res.data);
      } catch (error) {
        console.error("Failed to fetch courses:", error);
        toast.error("Failed to load courses. Please try again later.");
      } finally {
        setLoading(false);
      }
    }
    getData();
  }, []);

  return (
    <div className="w-full min-h-screen m-0 p-0">
      {/* Hero Header Section */}
      <section className="backdrop-gradient py-20 px-8 md:px-12 lg:px-16">
        <div className="w-full text-center animate-fade-in-up">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Explore Our{" "}
            <span className="bg-gradient-to-r from-pink-400 to-yellow-300 bg-clip-text text-transparent">
              Courses
            </span>
          </h1>
          <p className="text-white/90 text-xl max-w-3xl mx-auto">
            Discover world-class courses designed by industry experts to help
            you master in-demand skills and advance your career.
          </p>
        </div>
      </section>

      {/* Courses Grid Section */}
      <section className="py-20 px-8 md:px-12 lg:px-16 bg-gray-50">
        <div className="w-full">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="h-16 w-16 text-indigo-600 animate-spin mb-4" />
              <p className="text-gray-600 text-lg">Loading courses...</p>
            </div>
          ) : card.length === 0 ? (
            <div className="text-center py-20">
              <div className="mb-6">
                <svg
                  className="mx-auto h-24 w-24 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                No Courses Available
              </h3>
              <p className="text-gray-600 mb-6">
                We're working on adding new courses. Check back soon!
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {card.map((c) => (
                <CourseCard key={c._id} course={c} actionType="enroll" />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
