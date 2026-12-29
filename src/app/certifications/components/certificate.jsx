"use client";

import { ExternalLink, Award, CheckCircle2, Trash2 } from "lucide-react";
import { SiGoogle } from "react-icons/si";
import { useSession } from "next-auth/react";

function Certificate({
  certifications = [],
  activeCategory = "All",
  handleDeleteCertificate,
}) {
  const { data: session, status } = useSession();

  const isAdmin = status === "authenticated" && session?.user?.role === "admin";

  const filteredCertificates =
    activeCategory === "All"
      ? certifications
      : certifications.filter((cert) => cert.category === activeCategory);

  const renderIssuerLogo = (type) => {
    switch (type) {
      case "ibm":
        return (
          <span className="text-xs font-black text-[#2a85e8] px-2 py-1 bg-black/70 rounded">
            IBM
          </span>
        );

      case "cognitiveclass":
        return (
          <span className="px-2 py-1 rounded bg-purple-950 text-purple-300 text-[9px] font-bold">
            Cognitive Class
          </span>
        );

      case "integral":
        return (
          <span className="w-6 h-6 rounded bg-black flex items-center justify-center text-purple-400 font-black text-[10px]">
            IU
          </span>
        );

      case "hackerrank":
        return (
          <span className="w-6 h-6 rounded bg-[#00ea64] flex items-center justify-center text-black font-black">
            H
          </span>
        );

      case "coursera":
        return (
          <span className="w-6 h-6 rounded-full bg-[#0056D2] flex items-center justify-center text-white font-bold">
            C
          </span>
        );

      case "google":
        return (
          <span className="p-1 rounded bg-black flex items-center justify-center">
            <SiGoogle size={13} className="text-amber-400" />
          </span>
        );

      default:
        return (
          <span className="p-1 rounded bg-black text-purple-400">
            <Award size={14} />
          </span>
        );
    }
  };

  if (filteredCertificates.length === 0) {
    return (
      <div className="text-center py-16 rounded-2xl bg-[#0c1018] border border-white/5">
        <Award size={35} className="mx-auto text-purple-400/40 mb-3" />

        <h3 className="text-white font-semibold">No Certificates Found</h3>

        <p className="text-xs text-slate-500 mt-2">
          No certificates available in this category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredCertificates.map((cert) => (
        <div
          key={cert._id}
          className="rounded-2xl bg-[#0c1018] border border-white/5 hover:border-purple-500/40 transition-all flex flex-col justify-between shadow-lg shadow-black/40 overflow-hidden group">
          <div>
            {/* Certificate Preview */}
            <div className="relative w-full h-44 bg-linear-to-br from-[#121626] to-[#0a0d18] overflow-hidden border-b border-white/5">
              <a
                href={cert.certificateUrl}
                target="_blank"
                rel="noreferrer"
                className="w-full h-full flex flex-col items-center justify-center">
                <Award
                  size={45}
                  className="text-purple-400/40 mb-3 group-hover:scale-110 transition-transform"
                />

                <span className="text-xs font-semibold text-purple-300">
                  {cert.issuer} Certificate
                </span>

                <span className="text-[10px] text-slate-500 mt-1">
                  Click to preview
                </span>
              </a>

              {/* Issuer Logo */}
              <div className="absolute top-3 left-3 z-10">
                {renderIssuerLogo(cert.logoType)}
              </div>

              {/* Uploaded Badge */}
              <div className="absolute top-3 right-3 z-10">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-black/75 text-cyan-400 border border-cyan-500/40">
                  <CheckCircle2 size={11} />
                  Uploaded
                </span>
              </div>
            </div>

            {/* Certificate Details */}
            <div className="p-5 sm:p-6 space-y-2">
              <h3 className="text-base font-bold text-white group-hover:text-purple-300 transition-colors line-clamp-1">
                {cert.title}
              </h3>

              <p className="text-xs text-purple-400/90 font-medium">
                {cert.issuer}
                <span className="text-slate-600"> | </span>
                <span className="text-slate-400">{cert.issueDate}</span>
              </p>

              <p className="text-xs text-slate-400 leading-relaxed pt-1 line-clamp-3">
                {cert.description || "No description available."}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="p-5 sm:p-6 pt-0 mt-2 flex items-center gap-2">
            <a
              href={cert.certificateUrl}
              target="_blank"
              rel="noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-purple-300 hover:text-white bg-purple-950/30 hover:bg-purple-600/40 border border-purple-500/30 transition-all">
              View Certificate
              <ExternalLink size={13} />
            </a>

            {/* Admin-only Delete Button */}
            {isAdmin && (
              <button
                onClick={() => handleDeleteCertificate?.(cert._id, cert.title)}
                className="px-3 py-2.5 rounded-xl text-rose-400 hover:text-rose-300 bg-rose-950/20 hover:bg-rose-900/30 border border-rose-500/20 transition-all"
                title="Delete Certificate"
                aria-label={`Delete ${cert.title}`}>
                <Trash2 size={13} />
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Certificate;
