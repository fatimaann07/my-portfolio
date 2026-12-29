import {
  Mail,
  MapPin,
  Sparkles,
  Clock,
  ArrowRight,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";

export default function ContactInfo({ config }) {
  const {
    email,
    whatsappNumber,
    linkedInUrl,
    githubUrl,
    location,
    responseTime,
  } = config;

  const whatsappMessage = encodeURIComponent(
    "Hi Ansaf, I found your portfolio and wanted to reach out!"
  );

  return (
    <div className="lg:col-span-5 space-y-4">
      {/* Availability */}
      <div className="p-5 rounded-2xl bg-linear-to-br from-[#101426] to-[#0c0f1c] border border-purple-500/30 shadow-lg shadow-purple-950/20 flex items-center justify-between">
        <div className="flex items-center gap-3.5">
          <div className="relative">
            <div className="w-3 h-3 rounded-full bg-emerald-400" />
            <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping absolute inset-0" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              Current Availability
            </h4>
            <p className="text-xs text-slate-400 mt-0.5">
              Available for internships, projects &amp; freelance
            </p>
          </div>
        </div>
        <Sparkles size={18} className="text-purple-400 shrink-0" />
      </div>

      {/* Direct contact channels */}
      <div className="space-y-3">
        <a
          href={`mailto:${email}`}
          className="group p-4 rounded-xl bg-[#0c1018] border border-white/5 hover:border-purple-500/40 transition-all flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl border border-purple-500/30 bg-purple-950/40 flex items-center justify-center text-purple-400">
              <Mail size={18} />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Email Directly
              </p>
              <p className="text-xs font-bold text-white group-hover:text-purple-400 transition-colors">
                {email}
              </p>
            </div>
          </div>
          <ArrowRight size={15} className="text-slate-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
        </a>

        <a
          href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
          target="_blank"
          rel="noreferrer"
          className="group p-4 rounded-xl bg-[#0c1018] border border-white/5 hover:border-emerald-500/40 transition-all flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl border border-emerald-500/30 bg-emerald-950/40 flex items-center justify-center text-emerald-400">
              <FaWhatsapp size={19} />
            </div>
            <div>
              <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                WhatsApp Message / Call
              </p>
              <p className="text-xs font-bold text-white group-hover:text-emerald-400 transition-colors">
                Chat on WhatsApp
              </p>
            </div>
          </div>
          <ArrowRight size={15} className="text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
        </a>

        <InfoCard
          icon={<MapPin size={18} />}
          label="Location"
          value={location}
          color="pink"
        />

        <InfoCard
          icon={<Clock size={18} />}
          label="Response Time"
          value={responseTime}
          color="cyan"
        />
      </div>

      {/* Social links */}
      <div className="p-5 rounded-2xl bg-[#0c1018] border border-white/5 space-y-3">
        <h4 className="text-xs font-bold text-white uppercase tracking-wider">
          Professional Networks
        </h4>

        <div className="grid grid-cols-2 gap-3">
          <SocialLink
            href={linkedInUrl}
            label="LinkedIn"
            icon={<FaLinkedin size={16} />}
            hoverColor="blue"
          />
          <SocialLink
            href={githubUrl}
            label="GitHub"
            icon={<FaGithub size={16} />}
            hoverColor="purple"
          />
        </div>
      </div>
    </div>
  );
}

function InfoCard({ icon, label, value, color }) {
  const colorClasses = {
    pink: "border-pink-500/30 bg-pink-950/40 text-pink-400",
    cyan: "border-cyan-500/30 bg-cyan-950/40 text-cyan-400",
  };

  return (
    <div className="p-4 rounded-xl bg-[#0c1018] border border-white/5 flex items-center gap-4">
      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${colorClasses[color]}`}>
        {icon}
      </div>
      <div>
        <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
          {label}
        </p>
        <p className="text-xs font-bold text-slate-200">{value}</p>
      </div>
    </div>
  );
}

function SocialLink({ href, label, icon, hoverColor }) {
  const hoverClasses = {
    blue: "hover:border-blue-500/40 group-hover:text-blue-400",
    purple: "hover:border-purple-500/40 group-hover:text-purple-400",
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#121724] border border-white/5 text-xs font-medium text-slate-300 hover:text-white transition-all group ${hoverClasses[hoverColor]}`}
    >
      <span className="text-slate-400 transition-colors">{icon}</span>
      <span>{label}</span>
    </a>
  );
}
