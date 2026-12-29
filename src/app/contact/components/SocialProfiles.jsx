import {
  Sparkles,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";

import { contactDetails } from "../data/contactData";

export default function SocialProfiles() {
  return (
    <div className="p-6 rounded-2xl bg-linear-to-br from-[#0e1222] to-[#0b0e18] border border-purple-500/20 space-y-4">

      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-purple-400">
        <Sparkles size={14} />
        <span>Social Profiles</span>
      </div>

      <p className="text-xs text-slate-400 leading-relaxed">
        Connect with me on LinkedIn or check out my code repositories
        and ongoing projects on GitHub.
      </p>

      <div className="grid grid-cols-2 gap-3 pt-1">

        <a
          href={contactDetails.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0077b5]/15 hover:bg-[#0077b5]/25 border border-[#0077b5]/40 text-sky-300 hover:text-white text-xs font-semibold transition-all"
        >
          <FaLinkedinIn size={14} />
          <span>LinkedIn</span>
        </a>

        <a
          href={contactDetails.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-purple-500/40 text-slate-200 hover:text-white text-xs font-semibold transition-all"
        >
          <FaGithub size={14} />
          <span>GitHub</span>
        </a>

      </div>
    </div>
  );
}