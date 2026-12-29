"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import AddCertificate from "./components/addCertificate";
import Hero from "./components/Hero";
import FilterPills from "./components/FilterPills";
import Certificate from "./components/certificate";
import Learning from "./components/Learning";

export default function CertificationsPage() {
  const [certifications, setCertifications] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  // Fetch certificates from MongoDB
  const fetchCertificates = async () => {
    try {
      setError("");

      const response = await fetch("/api/certificates", {
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to fetch certificates");
      }

      setCertifications(data.certificates || []);
    } catch (error) {
      console.error("Certificate fetching error:", error);
      setError(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // Initial certificate fetching
  useEffect(() => {
    let ignore = false;

    async function loadCertificates() {
      try {
        const response = await fetch("/api/certificates", {
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to fetch certificates");
        }

        if (!ignore) {
          setCertifications(data.certificates || []);
        }
      } catch (error) {
        if (!ignore) {
          console.error("Certificate fetching error:", error);
          setError(error.message || "Something went wrong");
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    loadCertificates();

    return () => {
      ignore = true;
    };
  }, []);

  // Delete certificate
  const handleDeleteCertificate = async (id, title) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${title}"?`,
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);

      const response = await fetch(`/api/certificates/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to delete certificate");
      }

      // Remove deleted certificate from UI
      setCertifications((prev) => prev.filter((cert) => cert._id !== id));

      window.alert("Certificate deleted successfully!");
    } catch (error) {
      console.error("Certificate deletion error:", error);

      window.alert(error.message || "Failed to delete certificate");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <section className="min-h-screen bg-[#07090e] text-slate-200 selection:bg-purple-600/30 selection:text-purple-300 font-sans antialiased py-10">
      <div className="mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-slate-400 lg:hidden">
          <Link
            href="/projects"
            className="hover:text-slate-200 transition-colors">
            Back
          </Link>

          <ChevronRight size={13} className="text-slate-600" />

          <span className="text-purple-400 font-medium">Certificates</span>
        </div>

        {/* Hero */}
        <Hero />

        {/* Category Filters */}
        <FilterPills
          activeCategory={activeCategory}
          setActiveCategory={setActiveCategory}
        />

        {/* Certificates */}
        {loading ? (
          <div className="text-center py-16 text-purple-300">
            Loading certificates...
          </div>
        ) : error ? (
          <div className="text-center py-16 text-red-400">
            {error}

            <button
              onClick={fetchCertificates}
              className="block mx-auto mt-4 text-purple-400 underline">
              Try again
            </button>
          </div>
        ) : (
          <Certificate
            certifications={certifications}
            activeCategory={activeCategory}
            handleDeleteCertificate={handleDeleteCertificate}
            deletingId={deletingId}
          />
        )}

        {/* Add Certificate */}
        <AddCertificate />

        {/* Additional Learning */}
        <Learning />
      </div>
    </section>
  );
}
