import React from "react";
import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8 px-6 w-full">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div>
            <h3 className="text-2xl font-bold text-white mb-6">UpSkillX</h3>
            <p className="text-gray-400 mb-6">
              Empowering individuals to master new skills and advance their
              careers through quality online education.
            </p>
            <div className="flex space-x-4">
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.facebook.com/upskillx"
                className="text-gray-400 hover:text-white transition duration-300"
              >
                <FaFacebookF className="h-6 w-6" />
              </a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.twitter.com/upskillx"
                className="text-gray-400 hover:text-white transition duration-300"
              >
                <FaTwitter className="h-6 w-6" />
              </a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.instagram.com/upskillx"
                className="text-gray-400 hover:text-white transition duration-300"
              >
                <FaInstagram className="h-6 w-6" />
              </a>
              <a
                target="_blank"
                rel="noopener noreferrer"
                href="https://www.linkedin.com/company/upskillx"
                className="text-gray-400 hover:text-white transition duration-300"
              >
                <FaLinkedinIn className="h-6 w-6" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-6">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-gray-400 hover:text-white transition duration-300"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/courses"
                  className="text-gray-400 hover:text-white transition duration-300"
                >
                  Courses
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 hover:text-white transition duration-300"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-400 hover:text-white transition duration-300"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-gray-400 hover:text-white transition duration-300"
                >
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-6">
              Categories
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/category/development"
                  className="text-gray-400 hover:text-white transition duration-300"
                >
                  Development
                </Link>
              </li>
              <li>
                <Link
                  href="/category/business"
                  className="text-gray-400 hover:text-white transition duration-300"
                >
                  Business
                </Link>
              </li>
              <li>
                <Link
                  href="/category/data-science"
                  className="text-gray-400 hover:text-white transition duration-300"
                >
                  Data Science
                </Link>
              </li>
              <li>
                <Link
                  href="/category/design"
                  className="text-gray-400 hover:text-white transition duration-300"
                >
                  Design
                </Link>
              </li>
              <li>
                <Link
                  href="/category/marketing"
                  className="text-gray-400 hover:text-white transition duration-300"
                >
                  Marketing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-6">
              Stay Updated
            </h4>
            <p className="text-gray-400 mb-4">
              Subscribe to our newsletter for the latest updates.
            </p>
            <form className="space-y-3">
              <div>
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full px-4 py-3 rounded-lg bg-gray-800 text-white border border-gray-700 focus:outline-none focus:border-blue-500"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2025 UpSkillX. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link
                href="/privacy"
                className="text-gray-400 hover:text-white text-sm transition duration-300"
              >
                Privacy Policy
              </Link>
              <Link
                href="/terms"
                className="text-gray-400 hover:text-white text-sm transition duration-300"
              >
                Terms of Service
              </Link>
              <Link
                href="/faq"
                className="text-gray-400 hover:text-white text-sm transition duration-300"
              >
                FAQ
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
