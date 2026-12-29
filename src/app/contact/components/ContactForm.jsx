"use client";

import { useState } from "react";

import {
  Send,
  CheckCircle2,
} from "lucide-react";

import { contactDetails } from "../data/contactData";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const mailtoLink = `mailto:${contactDetails.email}?subject=${encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailtoLink;

    setIsSubmitted(true);

    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <div className="lg:col-span-7">

      <div className="p-6 sm:p-8 rounded-2xl bg-[#0c1018] border border-white/5 shadow-xl shadow-black/40 space-y-6">

        <div>
          <h2 className="text-xl font-bold text-white">
            Send Me a Message
          </h2>

          <p className="text-xs text-slate-400 mt-1">
            Fill out the form below and your default mail client will open
            with your message pre-filled.
          </p>
        </div>

        {isSubmitted && (
          <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/40 flex items-center gap-3 text-xs text-emerald-300">

            <CheckCircle2
              size={18}
              className="text-emerald-400 shrink-0"
            />

            <span>
              Your message has been prepared for{" "}
              <strong>{contactDetails.email}</strong>.
            </span>

          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Name and Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div>
              <label className="text-xs font-semibold text-slate-300">
                Your Name *
              </label>

              <input
                type="text"
                name="name"
                required
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl bg-[#141a29] border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500 mt-1.5 transition-colors"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300">
                Your Email *
              </label>

              <input
                type="email"
                name="email"
                required
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-2.5 rounded-xl bg-[#141a29] border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500 mt-1.5 transition-colors"
              />
            </div>

          </div>

          {/* Subject */}
          <div>
            <label className="text-xs font-semibold text-slate-300">
              Subject
            </label>

            <input
              type="text"
              name="subject"
              placeholder="e.g. Internship Opportunity / Project Collaboration"
              value={formData.subject}
              onChange={handleChange}
              className="w-full px-4 py-2.5 rounded-xl bg-[#141a29] border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500 mt-1.5 transition-colors"
            />
          </div>

          {/* Message */}
          <div>
            <label className="text-xs font-semibold text-slate-300">
              Message *
            </label>

            <textarea
              rows={5}
              name="message"
              required
              placeholder="Write your message here..."
              value={formData.message}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-[#141a29] border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-purple-500 mt-1.5 resize-none transition-colors"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-[#7839ee] hover:bg-purple-600 text-white font-semibold text-xs transition-all shadow-lg shadow-purple-950/40 hover:scale-[1.01] cursor-pointer"
          >
            <span>Send Message</span>
            <Send size={14} />
          </button>

        </form>
      </div>
    </div>
  );
}