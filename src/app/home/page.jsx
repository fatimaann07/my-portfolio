"use client";

import { useState } from "react";
import ContactBreadcrumb from "./components/ContactBreadcrumb";
import ContactHeader from "./components/ContactHeader";
import ContactInfo from "./components/ContactInfo";
import ContactForm from "./components/ContactForm";
import { contactConfig } from "./components/contactConfig";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleEmailSubmit = (e) => {
    e.preventDefault();

    const mailtoSubject = encodeURIComponent(
      formData.subject || `Message from ${formData.name}`
    );

    const mailtoBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:${contactConfig.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    }, 4000);
  };

  const handleWhatsAppSend = () => {
    if (!formData.message.trim()) return;

    const text = encodeURIComponent(
      `Hi Ansaf, my name is ${formData.name || "Visitor"} (${formData.email || "No email provided"}).\n\n${formData.message}`
    );

    window.open(
      `https://wa.me/${contactConfig.whatsappNumber}?text=${text}`,
      "_blank"
    );
  };

  return (
    <section className="min-h-screen bg-[#07090e] text-slate-200 selection:bg-purple-600/30 selection:text-purple-300 font-sans antialiased py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <ContactBreadcrumb />
        <ContactHeader />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <ContactInfo config={contactConfig} />

          <ContactForm
            config={contactConfig}
            formData={formData}
            setFormData={setFormData}
            submitted={submitted}
            onEmailSubmit={handleEmailSubmit}
            onWhatsAppSend={handleWhatsAppSend}
          />
        </div>
      </div>
    </section>
  );
}
