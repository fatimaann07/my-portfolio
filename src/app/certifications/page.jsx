"use client";

import { useCallback, useEffect, useState } from "react";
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

  // Fetch certificates from API
  const getCertificates = async () => {
    const response = await fetch("/api/certificates", {
      method: "GET",
      cache: "no-store",
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to fetch certificates");
    }

    if (!Array.isArray(data.certificates)) {
      throw new Error("Invalid certificates response");
    }

    return data.certificates;
  };

  // Initial fetching
  useEffect(() => {
    let ignore = false;

    async function loadCertificates() {
      try {
        const certificates = await getCertificates();

        if (!ignore) {
          setCertifications(certificates);
          setError("");
        }
      } catch (err) {
        if (!ignore) {
          console.error("Certificate fetching error:", err);
          setError(err.message || "Something went wrong");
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

  // Retry fetching
  const handleRetry = async () => {
    try {
      setLoading(true);
      setError("");

      const certificates = await getCertificates();

      setCertifications(certificates);
    } catch (err) {
      console.error("Certificate fetching error:", err);
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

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

      setCertifications((prev) => prev.filter((cert) => cert._id !== id));

      window.alert("Certificate deleted successfully!");
    } catch (err) {
      console.error("Certificate deletion error:", err);

      window.alert(err.message || "Failed to delete certificate");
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
            <p>{error}</p>

            <button
              onClick={handleRetry}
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
