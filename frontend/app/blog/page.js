import React from "react";
import Footer from "@/components/Footer";

export default function Blog() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="backdrop-gradient py-20 px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-6">Our Blog</h1>
          <p className="text-white/90 text-xl">
            Latest insights, tips, and resources for learners.
          </p>
        </div>
      </section>
      <section className="py-16 px-8">
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-gray-600">Blog posts coming soon...</p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
