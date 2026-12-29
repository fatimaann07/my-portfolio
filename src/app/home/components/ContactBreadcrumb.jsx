import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function ContactBreadcrumb() {
  return (
    <div className="flex items-center gap-2 text-xs text-slate-400 lg:hidden">
      <Link href="/" className="hover:text-slate-200 transition-colors">
        Back to Home
      </Link>
      <ChevronRight size={13} className="text-slate-600" />
      <Link
        href="/certifications"
        className="hover:text-slate-200 transition-colors"
      >
        Back
      </Link>
      <ChevronRight size={13} className="text-slate-600" />
      <span className="text-purple-400 font-medium">Contact</span>
    </div>
  );
}
