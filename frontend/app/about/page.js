import React from "react";
import Footer from "@/components/Footer";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="backdrop-gradient py-20 px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-6">About UpSkillX</h1>
          <p className="text-white/90 text-xl">
            Empowering learners worldwide with quality education.
          </p>
        </div>
      </section>
      <section className="py-16 px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
          <p className="text-gray-700 mb-6">
            At UpSkillX, we believe that education should be accessible to everyone. Our platform connects students with world-class instructors to help them master in-demand skills.
          </p>
          <h2 className="text-3xl font-bold mb-4">What We Offer</h2>
          <ul className="list-disc list-inside text-gray-700 space-y-2">
            <li>Expert-led courses in various fields</li>
            <li>Self-paced learning options</li>
            <li>Certificates upon completion</li>
            <li>Supportive community</li>
          </ul>
        </div>
      </section>
      <Footer />
    </div>
  );
}
