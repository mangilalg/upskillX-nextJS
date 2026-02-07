import React from "react";
import Footer from "@/components/Footer";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="backdrop-gradient py-20 px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-6">Privacy Policy</h1>
        </div>
      </section>
      <section className="py-16 px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8 prose max-w-none">
          <h2>Introduction</h2>
          <p>Your privacy is important to us. This policy outlines how we collect and use your data.</p>
          <h2>Information We Collect</h2>
          <p>We collect information you provide when creating an account and using our services.</p>
          <h2>How We Use Your Information</h2>
          <p>We use your information to provide and improve our services.</p>
        </div>
      </section>
      <Footer />
    </div>
  );
}
