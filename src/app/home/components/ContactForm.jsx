"use client";

import { MessageSquare, CheckCircle2, Send } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function ContactForm({
  config,
  formData,
  setFormData,
  submitted,
  onEmailSubmit,
  onWhatsAppSend,
}) {
  return (
    <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#0c1018] border border-white/5 shadow-xl shadow-black/40 relative">
      <div className="flex items-center gap-2.5 mb-6">
        <div className="w-8 h-8 rounded-lg bg-purple-950/40 border border-purple-500/30 flex items-center justify-center text-purple-400">
          <MessageSquare size={16} />
        </div>
        <h3 className="text-lg font-bold text-white">Send a Direct Message</h3>
      </div>

      {submitted ? (
        <div className="py-16 flex flex-col items-center justify-center text-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-emerald-950/50 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <CheckCircle2 size={24} />
          </div>
          <h4 className="text-base font-bold text-white">
            Opening Email Client...
          </h4>
          <p className="text-xs text-slate-400 max-w-xs">
            Your message was drafted and transferred directly to send to{" "}
            {config.email}.
          </p>
        </div>
      ) : (
        <form onSubmit={onEmailSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Your Name" required>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="e.g. John Doe"
                className={inputClasses}
              />
            </FormField>

            <FormField label="Your Email" required>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="e.g. john@example.com"
                className={inputClasses}
              />
            </FormField>
          </div>

          <FormField label="Subject">
            <input
              type="text"
              value={formData.subject}
              onChange={(e) =>
                setFormData({ ...formData, subject: e.target.value })
              }
              placeholder="Project Inquiry / Internship Opportunity"
              className={inputClasses}
            />
          </FormField>

          <FormField label="Your Message" required>
            <textarea
              rows={5}
              required
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
              placeholder="Write your message here..."
              className={`${inputClasses} resize-none`}
            />
          </FormField>

          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <button
              type="submit"
              className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#7839ee] hover:bg-[#6b2fe0] text-white font-semibold text-xs transition-all shadow-lg shadow-purple-900/30"
            >
              <Send size={14} />
              <span>Send to My Email</span>
            </button>

            <button
              type="button"
              onClick={onWhatsAppSend}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 font-semibold text-xs transition-all"
            >
              <FaWhatsapp size={15} />
              <span>Send via WhatsApp</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}

const inputClasses =
  "w-full px-3.5 py-2.5 rounded-xl bg-[#121724] border border-white/5 focus:border-purple-500/50 focus:outline-none text-xs text-slate-200 placeholder:text-slate-600 transition-colors";

function FormField({ label, required = false, children }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs font-medium text-slate-300">
        {label} {required && <span className="text-purple-400">*</span>}
      </label>
      {children}
    </div>
  );
}
