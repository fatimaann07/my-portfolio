"use client";

import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { Plus } from "lucide-react";

function AddCertificate() {
  const router = useRouter();
  const { data: session, status } = useSession();

  const handleClick = () => {
    if (status === "loading") return;

    if (!session) {
      router.push("/login?callbackUrl=/certifications/upload");
      return;
    }

    if (session.user?.role !== "admin") {
      alert("Only administrators can add certificates.");
      return;
    }

    router.push("/certifications/upload");
  };

  return (
    <div className="flex justify-center pt-2">
      <button
        onClick={handleClick}
        disabled={status === "loading"}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/40 hover:border-purple-500 text-purple-300 hover:text-white font-semibold text-xs transition-all shadow-lg shadow-purple-950/30 hover:scale-[1.02] disabled:opacity-50"
      >
        <Plus size={16} />
        <span>Add Certificate</span>
      </button>
    </div>
  );
}

export default AddCertificate;