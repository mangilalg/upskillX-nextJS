import React from "react";
import Footer from "@/components/Footer";

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="backdrop-gradient py-20 px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-6">Terms of Service</h1>
        </div>
      </section>
      <section className="py-16 px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 prose max-w-none">
          <h2>Acceptance of Terms</h2>
          <p>By accessing our platform, you agree to these terms of service.</p>
          <h2>User Responsibilities</h2>
          <p>You are responsible for maintaining the confidentiality of your account.</p>
          <h2>Service Usage</h2>
          <p>Our services are provided "as is" without any warranties.</p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
