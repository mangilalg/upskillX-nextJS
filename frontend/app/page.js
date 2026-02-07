"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import axios from "axios";
import Footer from "@/components/Footer";

const API_URI = process.env.NEXT_PUBLIC_API_URI;

export default function Home() {
  const [featuredCourses, setFeaturedCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCourses() {
      try {
        const token = localStorage.getItem("token");
        const headers = token ? { Authorization: token } : {};

        // Use Next.js API route instead of direct backend call
        const response = await axios.get("/api/courses", { headers });
        // Get first 3 courses as featured
        setFeaturedCourses(response.data.slice(0, 3));
      } catch (error) {
        console.error("Error fetching courses:", error);
        // Fallback to empty array if error
        setFeaturedCourses([]);
      } finally {
        setLoading(false);
      }
    }

    fetchCourses();
  }, []);

  // Testimonials data
  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      role: "Frontend Developer",
      image:
        "https://thumbs.dreamstime.com/z/portrait-smiling-male-college-student-holding-books-white-background-67527198.jpg",
      text: "The web development course was exactly what I needed to land my dream job. The instructors were knowledgeable and the projects were challenging yet achievable.",
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Data Scientist",
      image:
        "https://www.westend61.de/images/0001411499pw/portrait-of-smiling-male-student-in-corridor-of-university-MASF19099.jpg",
      text: "UpSkillX transformed my career. I went from knowing basic statistics to implementing complex machine learning models in just 3 months.",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-gray-50 m-0 p-0">
      {/* Hero Section */}
      <section className="backdrop-gradient py-24 md:py-32 relative overflow-hidden">
        <div className="w-full px-8 md:px-12 lg:px-16">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 md:pr-12 mb-10 md:mb-0 text-center md:text-left animate-fade-in-up">
              <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                Elevate Your Skills with
              </h1>
              <img
                src="/upskillx.png"
                alt="UpSkillX"
                className="h-15 md:h-24 mx-auto md:mx-0 hero-logo-glow"
              />
              <p className="text-white/90 text-xl mb-10 leading-relaxed">
                Learn in-demand skills from industry experts and transform your
                career path with our world-class courses.
              </p>
              <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
                <Link
                  href="/courses"
                  className="bg-white text-indigo-700 hover:bg-gray-50 px-10 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-2xl hover:shadow-xl hover:scale-105 text-center"
                >
                  Explore Courses
                </Link>
                <Link
                  href="/signup"
                  className="bg-white/10 backdrop-blur-lg text-white border-2 border-white/50 hover:bg-white hover:text-indigo-700 px-10 py-4 rounded-xl font-bold text-lg transition-all duration-300 shadow-lg hover:scale-105 text-center"
                >
                  Join Free
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <img
                src="/home-page-hero-image.png"
                alt="Learning illustration"
                className="rounded-2xl shadow-2xl max-w-full animate-float hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="p-6">
              <p className="text-4xl font-bold text-indigo-600 mb-2">10K+</p>
              <p className="text-gray-600 font-medium">Students</p>
            </div>
            <div className="p-6">
              <p className="text-4xl font-bold text-indigo-600 mb-2">200+</p>
              <p className="text-gray-600 font-medium">Courses</p>
            </div>
            <div className="p-6">
              <p className="text-4xl font-bold text-indigo-600 mb-2">50+</p>
              <p className="text-gray-600 font-medium">Instructors</p>
            </div>
            <div className="p-6">
              <p className="text-4xl font-bold text-indigo-600 mb-2">4.8</p>
              <p className="text-gray-600 font-medium">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section className="py-20 px-8 md:px-12 lg:px-16">
        <div className="w-full">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                Featured Courses
              </h2>
              <p className="text-gray-600 max-w-2xl">
                Take your skills to the next level with our top-rated courses.
              </p>
            </div>
            <Link
              href="/courses"
              className="text-indigo-600 hover:text-indigo-800 font-medium hidden md:block"
            >
              View All →
            </Link>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-indigo-600"></div>
            </div>
          ) : featuredCourses.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-600 text-lg">
                No courses available at the moment.
              </p>
              <Link
                href="/courses"
                className="mt-4 inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 transition"
              >
                Browse All Courses
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCourses.map((course) => (
                <div
                  key={course._id}
                  className="bg-white rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 card-hover flex flex-col h-full"
                >
                  <div className="relative flex-shrink-0">
                    <img
                      src={course.poster}
                      alt={course.name}
                      className="w-full h-56 object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                      {course.duration}
                    </div>
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                      <span className="text-indigo-600 font-bold text-lg">
                        ${course.price}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="text-xl font-bold text-gray-900 mb-3 hover:text-indigo-600 transition duration-300">
                      {course.name}
                    </h3>
                    <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-grow">
                      {course.description}
                    </p>
                    <Link
                      href={`/courses/enroll/${course._id}`}
                      className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 mt-auto text-center"
                    >
                      View Course
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-12 md:hidden">
            <Link
              href="/courses"
              className="bg-indigo-700 text-white hover:bg-indigo-800 px-6 py-3 rounded-md font-medium transition duration-300 shadow-md inline-block"
            >
              View All Courses
            </Link>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 px-6 bg-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Browse By Category
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Find the perfect course in your area of interest.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              "Development",
              "Business",
              "Data Science",
              "Design",
              "Marketing",
              "IT & Software",
            ].map((category, index) => (
              <Link
                key={index}
                href={`/category/${category.toLowerCase().replace(" & ", "-")}`}
                className="bg-white p-6 rounded-xl shadow-md text-center hover:shadow-lg transition duration-300 hover:bg-indigo-50"
              >
                <div className="bg-indigo-100 w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-7 w-7 text-indigo-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <h3 className="text-gray-800 font-medium">{category}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              What Our Students Say
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Hear from our community of learners.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white p-8 rounded-xl shadow-md border border-gray-100"
              >
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full mr-4"
                  />
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">
                      {testimonial.name}
                    </h3>
                    <p className="text-indigo-600">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-indigo-800 to-blue-900">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Start Your Learning Journey Today
          </h2>
          <p className="text-blue-100 text-xl mb-10 max-w-3xl mx-auto">
            Join thousands of students who have already advanced their careers
            with UpSkillX.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/signup"
              className="bg-white text-indigo-700 hover:bg-blue-50 px-8 py-4 rounded-lg font-semibold transition duration-300 shadow-lg text-lg"
            >
              Sign Up For Free
            </Link>
            <Link
              href="/courses"
              className="bg-transparent text-white border-2 border-white hover:bg-white/10 px-8 py-4 rounded-lg font-semibold transition duration-300 shadow-md text-lg"
            >
              Browse Courses
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
