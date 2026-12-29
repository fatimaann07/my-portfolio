import { FaGithub,FaLinkedin } from "react-icons/fa";
import { Mail, ArrowUp } from "lucide-react";

FaGithub
function Footer({scrollToTop}) {
  return (
    <footer className="border-t border-white/5 py-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xl font-black text-purple-500">AF</span>
          <span className="text-sm font-semibold text-white">Ansaf Fatima</span>
        </div>

        <div className="flex items-center gap-5 text-slate-400">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors">
            <FaGithub size={18} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className="hover:text-white transition-colors">
            <FaLinkedin size={18} />
          </a>
          <a
            href="mailto:contact@ansaf.me"
            className="hover:text-white transition-colors">
            <Mail size={18} />
          </a>
        </div>

        <div className="flex items-center gap-4 text-xs text-slate-500">
          <p>&copy; 2024 Ansaf Fatima. All rights reserved.</p>
          <button
            onClick={scrollToTop}
            className="w-8 h-8 rounded-full border border-white/10 hover:border-purple-500/50 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
            aria-label="Back to top">
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
