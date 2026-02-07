import React from "react";
import Footer from "@/components/Footer";

export default function FAQ() {
  const faqs = [
    { q: "How do I enroll in a course?", a: "Click on any course and hit the 'Enroll Now' button." },
    { q: "Are certificates provided?", a: "Yes, you'll receive a certificate upon course completion." },
    { q: "Can I access courses offline?", a: "Currently, all courses require an internet connection." },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="backdrop-gradient py-20 px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-6">Frequently Asked Questions</h1>
        </div>
      </section>
      <section className="py-16 px-8">
        <div className="max-w-4xl mx-auto space-y-6">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-2">{faq.q}</h3>
              <p className="text-gray-700">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
