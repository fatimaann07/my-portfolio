"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Award, X, Upload } from "lucide-react";
import { useRouter } from "next/navigation";

export default function UploadForm() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      category: "Data Science & AI",
      logoType: "default",
    },
  });

  const selectedFile = watch("certificate");
  const selectedImage = watch("certificateImage");

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      // STEP 1: Upload certificate to Cloudinary

      const formData = new FormData();

      formData.append("certificate", data.certificate[0]);

      const uploadResponse = await fetch("/api/certificates/upload", {
        method: "POST",
        body: formData,
      });

      const uploadResult = await uploadResponse.json();

      if (!uploadResponse.ok) {
        throw new Error(uploadResult.error);
      }

      // STEP 2: Upload certificate image to Cloudinary

const imageFormData = new FormData();

imageFormData.append(
  "certificate",
  data.certificateImage[0]
);

const imageResponse = await fetch("/api/certificates/upload", {
  method: "POST",
  body: imageFormData,
});

const imageResult = await imageResponse.json();

if (!imageResponse.ok) {
  throw new Error(imageResult.error);
}

      // STEP 2: Save certificate details in MongoDB

      const certificateData = {
  title: data.title,
  issuer: data.issuer,
  issueDate: data.issueDate,
  category: data.category,
  logoType: data.logoType,
  description: data.description,

  // PDF details
  certificateUrl: uploadResult.url,
  publicId: uploadResult.publicId,
  resourceType: uploadResult.resourceType,

  // Image details
  imageUrl: imageResult.url,
  imagePublicId: imageResult.publicId,
};

      const saveResponse = await fetch("/api/certificates/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(certificateData),
      });

      const saveResult = await saveResponse.json();

      if (!saveResponse.ok) {
        throw new Error(saveResult.error);
      }

      // STEP 3: Success

      alert("Certificate added successfully!");

      reset();

      router.push("/certifications");
      router.refresh();
    } catch (error) {
      console.error("Certificate error:", error);

      alert(error.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0e121d] border border-purple-500/30 p-6 shadow-2xl shadow-purple-950/50 space-y-4">
        {/* Header */}

        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Award size={18} className="text-purple-400" />
            Add New Certificate
          </h3>

          <button
            type="button"
            onClick={() => router.push("/certifications")}
            className="text-slate-400 hover:text-white">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          {/* Title */}

          <div>
            <label className="text-xs font-semibold text-slate-300">
              Certificate Title *
            </label>

            <input
              {...register("title", {
                required: "Title is required",
              })}
              placeholder="e.g. AWS Certified Solutions Architect"
              className="w-full px-3 py-2 rounded-xl bg-[#141a29] border border-white/10 text-xs text-white mt-1"
            />

            {errors.title && (
              <p className="text-red-400 text-xs mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Issuer and Date */}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-300">
                Issuer *
              </label>

              <input
                {...register("issuer", {
                  required: "Issuer is required",
                })}
                placeholder="Amazon Web Services"
                className="w-full px-3 py-2 rounded-xl bg-[#141a29] border border-white/10 text-xs text-white mt-1"
              />

              {errors.issuer && (
                <p className="text-red-400 text-xs mt-1">
                  {errors.issuer.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300">
                Issue Date *
              </label>

              <input
                type="month"
                {...register("issueDate", {
                  required: "Issue date is required",
                })}
                className="w-full px-3 py-2 rounded-xl bg-[#141a29] border border-white/10 text-xs text-white mt-1"
              />

              {errors.issueDate && (
                <p className="text-red-400 text-xs mt-1">
                  {errors.issueDate.message}
                </p>
              )}
            </div>
          </div>

          {/* Category and Logo */}

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-300">
                Category
              </label>

              <select
                {...register("category")}
                className="w-full px-3 py-2 rounded-xl bg-[#141a29] border border-white/10 text-xs text-white mt-1">
                <option value="Data Science & AI">Data Science & AI</option>
                <option value="Programming">Programming</option>
                <option value="Tools">Tools</option>
                <option value="Others">Others</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-300">
                Issuer Logo Type
              </label>

              <select
                {...register("logoType")}
                className="w-full px-3 py-2 rounded-xl bg-[#141a29] border border-white/10 text-xs text-white mt-1">
                <option value="default">Default Award</option>
                <option value="ibm">IBM</option>
                <option value="integral">Integral University</option>
                <option value="cognitiveclass">Cognitive Class</option>
                <option value="coursera">Coursera</option>
                <option value="hackerrank">HackerRank</option>
                <option value="google">Google</option>
              </select>
            </div>
          </div>

          {/* Certificate File */}

          <div>
            <label className="text-xs font-semibold text-slate-300">
              Upload Certificate *
            </label>

            <label className="flex items-center gap-3 p-4 mt-1 rounded-xl border border-dashed border-purple-500/40 bg-[#141a29] cursor-pointer hover:border-purple-500">
              <Upload size={20} className="text-purple-400" />

              <span className="text-xs text-slate-300">
                {selectedFile?.[0]?.name || "Select PDF, PNG or JPG"}
              </span>

              <input
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                {...register("certificate", {
                  required: "Please select a certificate",

                  validate: {
                    fileType: (files) =>
                      ["application/pdf", "image/png", "image/jpeg"].includes(
                        files?.[0]?.type,
                      ) || "Only PDF, PNG and JPG are allowed",

                    fileSize: (files) =>
                      files?.[0]?.size <= 10 * 1024 * 1024 ||
                      "Maximum file size is 10MB",
                  },
                })}
                className="hidden"
              />
            </label>

            {errors.certificate && (
              <p className="text-red-400 text-xs mt-1">
                {errors.certificate.message}
              </p>
            )}
          </div>

          {/* Certificate Image */}

<div>
  <label className="text-xs font-semibold text-slate-300">
    Upload Certificate Image *
  </label>

  <label className="flex items-center gap-3 p-4 mt-1 rounded-xl border border-dashed border-purple-500/40 bg-[#141a29] cursor-pointer hover:border-purple-500">

    <Upload size={20} className="text-purple-400" />

    <span className="text-xs text-slate-300">
      {selectedImage?.[0]?.name || "Select Certificate Image (JPG/PNG)"}
    </span>

    <input
      type="file"
      accept="image/png,image/jpeg"
      {...register("certificateImage", {
        required: "Please upload a certificate image",

        validate: {
          fileType: (files) =>
            ["image/png", "image/jpeg"].includes(files?.[0]?.type) ||
            "Only JPG and PNG images are allowed",

          fileSize: (files) =>
            files?.[0]?.size <= 5 * 1024 * 1024 ||
            "Maximum image size is 5MB",
        },
      })}
      className="hidden"
    />
  </label>

  {errors.certificateImage && (
    <p className="text-red-400 text-xs mt-1">
      {errors.certificateImage.message}
    </p>
  )}
</div>

          {/* Description */}

          <div>
            <label className="text-xs font-semibold text-slate-300">
              Description
            </label>

            <textarea
              rows={2}
              {...register("description")}
              placeholder="Brief summary of what you learned..."
              className="w-full px-3 py-2 rounded-xl bg-[#141a29] border border-white/10 text-xs text-white mt-1 resize-none"
            />
          </div>

          {/* Buttons */}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => router.push("/certifications")}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-semibold text-slate-300">
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-xs font-semibold text-white shadow-lg">
              {loading ? "Uploading..." : "Add Certificate"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
