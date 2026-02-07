"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import useAuthStore from "@/store/authStore";
import { ChevronDown, Menu, X } from "lucide-react";

export default function Navbar() {
  const { isLoggedIn, userData, logout } = useAuthStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  // Prevent hydration mismatch by only showing auth state after mount
  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    logout();
    setIsMobileMenuOpen(false);
    router.push("/login");
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsProfileDropdownOpen(false);
  };

  return (
    <>
      <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 py-4 shadow-2xl sticky top-0 z-50 w-full m-0">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center">
              <Link
                href="/"
                onClick={closeMobileMenu}
                className="logo-container"
              >
                <img
                  src="/main-logo.png"
                  alt="UpSkillX"
                  className="h-12 w-auto main-logo"
                />
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-6">
              <Link
                href="/"
                className="text-white hover:text-blue-200 font-medium transition duration-300"
              >
                Home
              </Link>
              <Link
                href="/courses"
                className="text-white hover:text-blue-200 font-medium transition duration-300"
              >
                Courses
              </Link>
              <Link
                href="/contact"
                className="text-white hover:text-blue-200 font-medium transition duration-300"
              >
                Contact
              </Link>

              {/* Desktop Profile/Auth */}
              {!mounted ? (
                // Show placeholder during SSR to avoid hydration mismatch
                <div className="flex gap-3">
                  <div className="bg-white/20 px-4 py-2 rounded-md w-20 h-10 animate-pulse"></div>
                  <div className="bg-white/20 px-4 py-2 rounded-md w-20 h-10 animate-pulse"></div>
                </div>
              ) : isLoggedIn && userData ? (
                <div className="relative group">
                  <div className="flex items-center space-x-2 cursor-pointer p-2 rounded-md hover:bg-white/10 transition duration-300">
                    {userData.profilePicture ? (
                      <img
                        src={userData.profilePicture}
                        alt={userData.name}
                        className="w-10 h-10 rounded-full object-cover border-2 border-white"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 border-2 border-white flex items-center justify-center">
                        <span className="text-white font-bold text-lg">
                          {userData.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div className="flex flex-col">
                      <span className="text-white font-medium">
                        {userData.name}
                      </span>
                      {userData.role === "admin" && (
                        <span className="text-gray-200 text-xs font-light">
                          Admin
                        </span>
                      )}
                      {userData.role === "instructor" && (
                        <span className="text-gray-200 text-xs font-light">
                          Instructor
                        </span>
                      )}
                    </div>
                    <ChevronDown className="h-5 w-5 text-white" />
                  </div>

                  {/* Desktop Dropdown Menu */}
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-20 invisible group-hover:visible transition-all duration-300 opacity-0 group-hover:opacity-100">
                    <div className="py-1">
                      <Link
                        href="/profile"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-700"
                      >
                        Profile
                      </Link>
                      <Link
                        href="/my-courses"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-700"
                      >
                        My Courses
                      </Link>
                      <Link
                        href="/settings"
                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-700"
                      >
                        Settings
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                      >
                        Logout
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="flex gap-3">
                  <Link
                    href="/login"
                    className="bg-white text-indigo-700 hover:bg-blue-100 px-4 py-2 rounded-md font-medium transition duration-300 shadow-md"
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    className="bg-indigo-900 text-white hover:bg-indigo-800 px-4 py-2 rounded-md font-medium transition duration-300 shadow-md border border-white"
                  >
                    Signup
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden text-white focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-8 h-8" />
              ) : (
                <Menu className="w-8 h-8" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={closeMobileMenu}
        />
      )}

      {/* Mobile Menu Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out md:hidden ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Mobile Menu Header */}
          <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-6">
            <div className="flex justify-between items-center">
              <img
                src="/main-logo.png"
                alt="UpSkillX"
                className="h-10 w-auto main-logo"
              />
              <button
                onClick={closeMobileMenu}
                className="text-white focus:outline-none"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Mobile Profile Section */}
            {mounted && isLoggedIn && userData && (
              <div className="mt-4 pb-4 border-b border-white/20">
                <div className="flex items-center space-x-3">
                  {userData.profilePicture ? (
                    <img
                      src={userData.profilePicture}
                      alt={userData.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-white"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 border-2 border-white flex items-center justify-center">
                      <span className="text-white font-bold text-xl">
                        {userData.name.charAt(0).toUpperCase()}
                      </span>
                    </div>
                  )}
                  <div>
                    <p className="text-white font-semibold">{userData.name}</p>
                    <p className="text-white/80 text-sm">{userData.email}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Navigation Links */}
          <div className="flex-1 overflow-y-auto py-4">
            <Link
              href="/"
              onClick={closeMobileMenu}
              className="block px-6 py-3 text-gray-800 hover:bg-indigo-50 hover:text-indigo-600 font-medium transition duration-200"
            >
              Home
            </Link>
            <Link
              href="/courses"
              onClick={closeMobileMenu}
              className="block px-6 py-3 text-gray-800 hover:bg-indigo-50 hover:text-indigo-600 font-medium transition duration-200"
            >
              Courses
            </Link>
            <Link
              href="/contact"
              onClick={closeMobileMenu}
              className="block px-6 py-3 text-gray-800 hover:bg-indigo-50 hover:text-indigo-600 font-medium transition duration-200"
            >
              Contact
            </Link>

            {/* Mobile Profile Links */}
            {mounted && isLoggedIn && userData && (
              <>
                <div className="border-t border-gray-200 my-2"></div>
                <Link
                  href="/profile"
                  onClick={closeMobileMenu}
                  className="block px-6 py-3 text-gray-800 hover:bg-indigo-50 hover:text-indigo-600 font-medium transition duration-200"
                >
                  Profile
                </Link>
                <Link
                  href="/my-courses"
                  onClick={closeMobileMenu}
                  className="block px-6 py-3 text-gray-800 hover:bg-indigo-50 hover:text-indigo-600 font-medium transition duration-200"
                >
                  My Courses
                </Link>
                <Link
                  href="/settings"
                  onClick={closeMobileMenu}
                  className="block px-6 py-3 text-gray-800 hover:bg-indigo-50 hover:text-indigo-600 font-medium transition duration-200"
                >
                  Settings
                </Link>
              </>
            )}
          </div>

          {/* Mobile Auth Buttons */}
          <div className="p-6 border-t border-gray-200">
            {!mounted ? (
              <div className="bg-gray-200 w-full h-12 rounded-lg animate-pulse"></div>
            ) : isLoggedIn && userData ? (
              <button
                onClick={handleLogout}
                className="w-full bg-red-600 text-white py-3 rounded-lg font-semibold hover:bg-red-700 transition duration-300 shadow-md"
              >
                Logout
              </button>
            ) : (
              <div className="space-y-3">
                <Link
                  href="/login"
                  onClick={closeMobileMenu}
                  className="block w-full bg-indigo-600 text-white text-center py-3 rounded-lg font-semibold hover:bg-indigo-700 transition duration-300 shadow-md"
                >
                  Login
                </Link>
                <Link
                  href="/signup"
                  onClick={closeMobileMenu}
                  className="block w-full bg-white text-indigo-600 text-center py-3 rounded-lg font-semibold border-2 border-indigo-600 hover:bg-indigo-50 transition duration-300"
                >
                  Signup
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
