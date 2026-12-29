"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  FolderOpen,
  Globe,
  ImagePlus,
  Images,
  Layers,
  Link2,
  Loader2,
  Plus,
  Save,
  Sparkles,
  Upload,
  X,
} from "lucide-react";

import MediaPickerModal from "@/app/components/cms/MediaPickerModal";
import { isLocalFilePath } from "@/app/components/cms/CaseStudyImageFields";
import { uploadMediaFile, validateMediaFile } from "@/app/lib/media";
import {
  PORTFOLIO_CATEGORIES,
  PortfolioDemoMode,
} from "@/app/lib/portfolio";

export interface PortfolioFormValues {
  title: string;
  client: string;
  category: string;
  description: string;
  tagsInput: string;
  logoUrl: string;
  logoAlt: string;
  demoUrl: string;
  demoMode: PortfolioDemoMode;
  workImages: string[];
  workHighlightsInput: string;
  featured: boolean;
  status: "published" | "draft";
  order: number;
}

interface PortfolioEditorFormProps {
  mode: "create" | "edit";
  initialValues?: Partial<PortfolioFormValues>;
  onSubmit: (values: PortfolioFormValues) => Promise<void>;
}

/**
 * Reusable Portfolio create/edit form with card logo upload, Media Library
 * picker, View Demo configuration (live website or completed work gallery),
 * and live card preview.
 */
export default function PortfolioEditorForm({
  mode,
  initialValues,
  onSubmit,
}: PortfolioEditorFormProps) {
  const [formData, setFormData] = useState<PortfolioFormValues>({
    title: initialValues?.title || "",
    client: initialValues?.client || "",
    category: initialValues?.category || PORTFOLIO_CATEGORIES[0],
    description: initialValues?.description || "",
    tagsInput: initialValues?.tagsInput || "",
    logoUrl: initialValues?.logoUrl || "",
    logoAlt: initialValues?.logoAlt || "",
    demoUrl: initialValues?.demoUrl || "",
    demoMode: initialValues?.demoMode || "showcase",
    workImages: initialValues?.workImages || [],
    workHighlightsInput: initialValues?.workHighlightsInput || "",
    featured: Boolean(initialValues?.featured),
    status: initialValues?.status === "draft" ? "draft" : "published",
    order: typeof initialValues?.order === "number" ? initialValues.order : 10,
  });

  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadingWorkImages, setUploadingWorkImages] = useState(false);
  const [workUploadProgress, setWorkUploadProgress] = useState("");
  const [workImageUrlInput, setWorkImageUrlInput] = useState("");
  const [pickerTarget, setPickerTarget] = useState<"logo" | "work" | null>(
    null
  );
  const [errorMessage, setErrorMessage] = useState("");

  const parsedTags = formData.tagsInput
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const hasLocalLogoPath = isLocalFilePath(formData.logoUrl);
  const hasLocalWorkPath = formData.workImages.some((url) =>
    isLocalFilePath(url)
  );

  async function handleLogoUpload(file?: File) {
    if (!file) return;
    setErrorMessage("");

    const validation = validateMediaFile(file);
    if (!validation.valid) {
      setErrorMessage(validation.error || "Invalid image file.");
      return;
    }
    if (!file.type.startsWith("image/")) {
      setErrorMessage(
        "Please select a valid image file (JPG, PNG, WEBP, SVG, AVIF)."
      );
      return;
    }

    try {
      setUploadingLogo(true);
      setUploadProgress(15);
      const uploaded = await uploadMediaFile(file, {
        category: "project-gallery",
        onProgress: (pct) => setUploadProgress(pct),
      });
      setFormData((prev) => ({
        ...prev,
        logoUrl: uploaded.url,
        logoAlt: prev.logoAlt || prev.title || file.name,
      }));
    } catch (err: any) {
      console.error("Portfolio logo upload error:", err);
      setErrorMessage(err?.message || "Failed to upload card image.");
    } finally {
      setUploadingLogo(false);
      setUploadProgress(0);
    }
  }

  async function handleWorkImagesUpload(files: FileList | null) {
    if (!files || files.length === 0) return;
    setErrorMessage("");

    const validFiles: File[] = [];
    for (const file of Array.from(files)) {
      const validation = validateMediaFile(file);
      if (!validation.valid) {
        setErrorMessage(validation.error || `Invalid file: ${file.name}`);
        return;
      }
      if (!file.type.startsWith("image/")) {
        setErrorMessage(`"${file.name}" is not a valid image file.`);
        return;
      }
      validFiles.push(file);
    }

    try {
      setUploadingWorkImages(true);
      const uploadedUrls: string[] = [];
      for (let i = 0; i < validFiles.length; i++) {
        setWorkUploadProgress(`Uploading ${i + 1} of ${validFiles.length}...`);
        const uploaded = await uploadMediaFile(validFiles[i], {
          category: "project-gallery",
        });
        uploadedUrls.push(uploaded.url);
      }

      setFormData((prev) => ({
        ...prev,
        workImages: [...prev.workImages, ...uploadedUrls],
      }));
    } catch (err: any) {
      console.error("Work showcase image upload error:", err);
      setErrorMessage(
        err?.message || "Failed to upload completed work screenshot."
      );
    } finally {
      setUploadingWorkImages(false);
      setWorkUploadProgress("");
    }
  }

  function handleAddWorkImageUrl() {
    const trimmed = workImageUrlInput.trim();
    if (!trimmed) return;
    if (isLocalFilePath(trimmed)) {
      setErrorMessage(
        "Local Windows paths (D:\\...) cannot load online. Click 'Upload Work Screenshots' instead."
      );
      return;
    }
    setFormData((prev) => ({
      ...prev,
      workImages: [...prev.workImages, trimmed],
    }));
    setWorkImageUrlInput("");
  }

  function handleRemoveWorkImage(indexToRemove: number) {
    setFormData((prev) => ({
      ...prev,
      workImages: prev.workImages.filter((_, idx) => idx !== indexToRemove),
    }));
  }

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.title.trim() || !formData.category.trim()) {
      setErrorMessage("Please enter a project title and category.");
      return;
    }

    if (hasLocalLogoPath || hasLocalWorkPath) {
      setErrorMessage(
        "Local file paths (like D:\\...) cannot load online. Please upload image files from your device."
      );
      return;
    }

    if (formData.demoMode === "website" && !formData.demoUrl.trim()) {
      setErrorMessage(
        "Please enter the Live Website / Demo URL, or switch View Demo to 'Completed Work Showcase'."
      );
      return;
    }

    try {
      setSaving(true);
      await onSubmit({
        ...formData,
        title: formData.title.trim(),
        client: formData.client.trim(),
        category: formData.category.trim(),
        description: formData.description.trim(),
        logoUrl: formData.logoUrl.trim(),
        logoAlt: formData.logoAlt.trim(),
        demoUrl: formData.demoUrl.trim(),
      });
    } catch (err: any) {
      console.error("Portfolio save error:", err);
      setErrorMessage(
        err?.message || "Failed to save portfolio project. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl pb-20">
      <div className="mb-8">
        <Link
          href="/admin/portfolio"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#506B59] hover:text-[#29382F] transition"
        >
          <ArrowLeft size={14} /> Back to Portfolio
        </Link>
        <h1
          className="mt-2 text-2xl font-bold text-[#29382F] sm:text-3xl"
          style={{ fontFamily: "var(--font-heading), Georgia, serif" }}
        >
          {mode === "create"
            ? "Add Portfolio Project"
            : `Edit: ${formData.title || "Portfolio Project"}`}
        </h1>
        <p className="mt-1 text-xs text-[#506B59]">
          Configure the card details and choose what opens when visitors click
          &ldquo;View Demo&rdquo; — a live website or a completed work
          showcase.
        </p>
      </div>

      {errorMessage && (
        <div className="mb-6 flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700">
          <span>{errorMessage}</span>
          <button
            type="button"
            onClick={() => setErrorMessage("")}
            aria-label="Dismiss error"
          >
            <X size={14} />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* MAIN FORM */}
        <form onSubmit={handleFormSubmit} className="space-y-6 lg:col-span-8">
          <div className="space-y-5 rounded-2xl border border-[#DDE4D9] bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#29382F]">
              1. Project Details
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#29382F]">
                  Project Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, title: e.target.value }))
                  }
                  placeholder="e.g. Dream Decor Interior Growth Engine"
                  className="w-full rounded-xl border border-[#DDE4D9] p-3 text-sm focus:border-[#29382F] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#29382F]">
                  Client Name (Optional)
                </label>
                <input
                  type="text"
                  value={formData.client}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, client: e.target.value }))
                  }
                  placeholder="e.g. Dream Decor"
                  className="w-full rounded-xl border border-[#DDE4D9] p-3 text-sm focus:border-[#29382F] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#29382F]">
                Category *
              </label>
              <input
                type="text"
                required
                value={formData.category}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, category: e.target.value }))
                }
                placeholder="e.g. Web Design & Dev"
                className="w-full rounded-xl border border-[#DDE4D9] p-3 text-sm focus:border-[#29382F] focus:outline-none"
              />
              <div className="mt-2 flex flex-wrap gap-1.5">
                {PORTFOLIO_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, category: cat }))
                    }
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                      formData.category === cat
                        ? "bg-[#29382F] text-white"
                        : "bg-[#F4F7F2] text-[#506B59] hover:bg-[#E6EDE2]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#29382F]">
                Description *
              </label>
              <textarea
                rows={3}
                required
                value={formData.description}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                placeholder="Short summary of the project, website built, or marketing outcome..."
                className="w-full rounded-xl border border-[#DDE4D9] p-3 text-sm focus:border-[#29382F] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#29382F]">
                Tags (Comma Separated)
              </label>
              <input
                type="text"
                value={formData.tagsInput}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    tagsInput: e.target.value,
                  }))
                }
                placeholder="Next.js, Meta Ads, n8n, CRM"
                className="w-full rounded-xl border border-[#DDE4D9] p-3 text-sm focus:border-[#29382F] focus:outline-none"
              />
            </div>
          </div>

          {/* CARD LOGO / ICON UPLOADER */}
          <div className="space-y-4 rounded-2xl border border-[#DDE4D9] bg-white p-6 shadow-sm sm:p-8">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#29382F]">
                2. Card Logo / Thumbnail
              </h2>
              <span className="text-[11px] font-medium text-[#506B59]">
                Shown on card header (shows monogram if empty)
              </span>
            </div>

            {uploadingLogo ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#B6CBA9] bg-[#FAFBF9] p-8">
                <Loader2 size={24} className="mb-2 animate-spin text-[#29382F]" />
                <p className="text-xs font-semibold text-[#29382F]">
                  Uploading Image... {uploadProgress}%
                </p>
              </div>
            ) : !formData.logoUrl ? (
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setPickerTarget("logo")}
                  className="group flex flex-col items-center justify-center rounded-xl border border-dashed border-[#B6CBA9] bg-[#FAFBF9] p-6 text-center transition hover:bg-[#EEF3EA]"
                >
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#E8EEE5] text-[#29382F] transition-transform group-hover:scale-110">
                    <FolderOpen size={18} />
                  </div>
                  <span className="text-xs font-bold text-[#29382F]">
                    Choose from Media Library
                  </span>
                  <span className="mt-0.5 text-[11px] text-[#819080]">
                    Select existing image
                  </span>
                </button>

                <label className="group flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#B6CBA9] bg-[#FAFBF9] p-6 text-center transition hover:bg-[#EEF3EA]">
                  <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#E8EEE5] text-[#D78359] transition-transform group-hover:scale-110">
                    <ImagePlus size={18} />
                  </div>
                  <span className="text-xs font-bold text-[#29382F]">
                    Upload from Device
                  </span>
                  <span className="mt-0.5 text-[11px] text-[#819080]">
                    JPG, PNG, WEBP, SVG
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      void handleLogoUpload(e.target.files?.[0]);
                      e.target.value = "";
                    }}
                    className="hidden"
                  />
                </label>
              </div>
            ) : (
              <div className="overflow-hidden rounded-xl border border-[#DDE4D9] bg-[#FAFBF9]">
                {hasLocalLogoPath ? (
                  <div className="p-6 text-center text-xs font-semibold text-amber-700">
                    Local path ({formData.logoUrl}) cannot render online. Use
                    Replace Image below.
                  </div>
                ) : (
                  <img
                    src={formData.logoUrl}
                    alt={formData.logoAlt || formData.title || "Logo preview"}
                    className="max-h-52 w-full bg-[#FAFBF9] object-contain"
                  />
                )}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DDE4D9] bg-white px-4 py-2.5">
                  <span className="text-[11px] font-medium text-[#506B59]">
                    Card Image Controls
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setPickerTarget("logo")}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDE4D9] bg-[#FAFBF9] px-3 py-1.5 text-xs font-semibold text-[#29382F] hover:bg-[#EEF3EA]"
                    >
                      <FolderOpen size={13} />
                      Media Library
                    </button>
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#D78359] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#c37047]">
                      <Upload size={13} />
                      Replace Image
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          void handleLogoUpload(e.target.files?.[0]);
                          e.target.value = "";
                        }}
                        className="hidden"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={() =>
                        setFormData((prev) => ({ ...prev, logoUrl: "" }))
                      }
                      className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
                    >
                      <X size={13} />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#506B59]">
                  Card Image URL / Path
                </label>
                <input
                  type="text"
                  value={formData.logoUrl}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, logoUrl: e.target.value }))
                  }
                  placeholder="Uploaded URL or /images/..."
                  className="w-full rounded-xl border border-[#DDE4D9] p-3 text-sm focus:border-[#29382F] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#506B59]">
                  Alt Text
                </label>
                <input
                  type="text"
                  value={formData.logoAlt}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, logoAlt: e.target.value }))
                  }
                  placeholder="e.g. Project icon or preview"
                  className="w-full rounded-xl border border-[#DDE4D9] p-3 text-sm focus:border-[#29382F] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* VIEW DEMO ACTION & COMPLETED WORK UPLOADER */}
          <div className="space-y-5 rounded-2xl border border-[#DDE4D9] bg-white p-6 shadow-sm sm:p-8">
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-[#29382F]">
                3. &ldquo;View Demo&rdquo; Destination &amp; Completed Work
              </h2>
              <p className="mt-1 text-xs text-[#506B59]">
                Choose what visitors see when clicking{" "}
                <strong>View Demo</strong> on this card: open the live website
                directly, or open a rich popup showcasing completed work
                screenshots, deliverables, and live site link.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() =>
                  setFormData((prev) => ({ ...prev, demoMode: "showcase" }))
                }
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                  formData.demoMode === "showcase"
                    ? "border-[#29382F] bg-[#EEF5EB] ring-1 ring-[#29382F]"
                    : "border-[#DDE4D9] bg-[#FAFBF9] hover:bg-gray-50"
                }`}
              >
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#29382F] text-white">
                  <Layers size={17} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#29382F]">
                    Completed Work Showcase
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#506B59]">
                    Upload screenshots, creatives &amp; deliverables (+ optional
                    website button inside viewer)
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() =>
                  setFormData((prev) => ({ ...prev, demoMode: "website" }))
                }
                className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${
                  formData.demoMode === "website"
                    ? "border-[#29382F] bg-[#EEF5EB] ring-1 ring-[#29382F]"
                    : "border-[#DDE4D9] bg-[#FAFBF9] hover:bg-gray-50"
                }`}
              >
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#4164E4] text-white">
                  <Globe size={17} />
                </div>
                <div>
                  <p className="text-xs font-bold text-[#29382F]">
                    Open Live Website Directly
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#506B59]">
                    Clicking View Demo immediately opens your live website or
                    demo URL in a new tab
                  </p>
                </div>
              </button>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#29382F]">
                Live Website / Demo URL{" "}
                {formData.demoMode === "website" ? "*" : "(Optional)"}
              </label>
              <input
                type="text"
                required={formData.demoMode === "website"}
                value={formData.demoUrl}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, demoUrl: e.target.value }))
                }
                placeholder="https://clientwebsite.com or /case-studies/..."
                className="w-full rounded-xl border border-[#DDE4D9] p-3 text-sm focus:border-[#29382F] focus:outline-none"
              />
            </div>

            {/* Completed Work Screenshots Gallery Upload */}
            <div className="space-y-3 border-t border-[#DDE4D9] pt-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Images size={16} className="text-[#D78359]" />
                  <span className="text-xs font-bold text-[#29382F]">
                    Completed Work Screenshots / Creatives
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPickerTarget("work")}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDE4D9] bg-white px-3 py-1.5 text-xs font-bold text-[#29382F] hover:bg-[#FAFBF9]"
                  >
                    <FolderOpen size={13} />
                    Pick from Library
                  </button>

                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#29382F] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#3d5446]">
                    <ImagePlus size={13} />
                    {uploadingWorkImages
                      ? workUploadProgress || "Uploading..."
                      : "Upload Work Screenshots"}
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      disabled={uploadingWorkImages}
                      onChange={(e) => {
                        void handleWorkImagesUpload(e.target.files);
                        e.target.value = "";
                      }}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              {formData.workImages.length > 0 && (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {formData.workImages.map((url, idx) => (
                    <div
                      key={`${url.slice(0, 48)}-${idx}`}
                      className="relative aspect-video overflow-hidden rounded-xl border border-[#DDE4D9] bg-[#FAFBF9]"
                    >
                      <img
                        src={url}
                        alt={`Completed work ${idx + 1}`}
                        className="h-full w-full bg-[#FAFBF9] object-contain"
                      />
                      <span className="absolute left-2 top-2 rounded-md bg-black/65 px-2 py-0.5 text-[10px] font-bold text-white">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveWorkImage(idx)}
                        aria-label={`Remove work image ${idx + 1}`}
                        className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-red-600/90 text-white shadow-sm hover:bg-red-600"
                      >
                        <X size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Link2
                    size={14}
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#819080]"
                  />
                  <input
                    type="text"
                    value={workImageUrlInput}
                    onChange={(e) => setWorkImageUrlInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddWorkImageUrl();
                      }
                    }}
                    placeholder="Or paste screenshot URL / path and click Add"
                    className="w-full rounded-xl border border-[#DDE4D9] py-2.5 pl-9 pr-3 text-xs focus:border-[#29382F] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={handleAddWorkImageUrl}
                  className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#DDE4D9] bg-[#FAFBF9] px-3.5 py-2.5 text-xs font-bold text-[#29382F] hover:bg-[#EEF3EA]"
                >
                  <Plus size={14} />
                  Add
                </button>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold text-[#29382F]">
                Completed Work Highlights / Deliverables (One per line)
              </label>
              <textarea
                rows={3}
                value={formData.workHighlightsInput}
                onChange={(e) =>
                  setFormData((prev) => ({
                    ...prev,
                    workHighlightsInput: e.target.value,
                  }))
                }
                placeholder={
                  "Custom Next.js booking & catalog UI\n3.8x ROAS Meta Ads funnel\nAutomated WhatsApp lead routing via n8n"
                }
                className="w-full rounded-xl border border-[#DDE4D9] p-3 text-sm focus:border-[#29382F] focus:outline-none"
              />
            </div>
          </div>

          {/* PUBLISHING SETTINGS */}
          <div className="space-y-4 rounded-2xl border border-[#DDE4D9] bg-white p-6 shadow-sm sm:p-8">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#29382F]">
              4. Visibility &amp; Order
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#29382F]">
                  Status
                </label>
                <select
                  value={formData.status}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      status: e.target.value as "published" | "draft",
                    }))
                  }
                  className="w-full rounded-xl border border-[#DDE4D9] bg-white p-3 text-sm focus:border-[#29382F] focus:outline-none"
                >
                  <option value="published">Published (Live)</option>
                  <option value="draft">Draft (Hidden)</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#29382F]">
                  Display Order
                </label>
                <input
                  type="number"
                  min={1}
                  value={formData.order}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      order: Number(e.target.value) || 1,
                    }))
                  }
                  className="w-full rounded-xl border border-[#DDE4D9] p-3 text-sm focus:border-[#29382F] focus:outline-none"
                />
              </div>

              <div className="flex items-end">
                <label className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl border border-[#DDE4D9] p-3 text-xs font-bold text-[#29382F]">
                  <input
                    type="checkbox"
                    checked={formData.featured}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        featured: e.target.checked,
                      }))
                    }
                    className="h-4 w-4 rounded accent-[#29382F]"
                  />
                  Featured Project
                </label>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Link
              href="/admin/portfolio"
              className="rounded-xl border border-[#DDE4D9] bg-white px-6 py-3 text-xs font-bold text-[#29382F] hover:bg-gray-50 transition"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving || uploadingLogo || uploadingWorkImages}
              className="inline-flex items-center gap-2 rounded-xl bg-[#29382F] px-7 py-3 text-xs font-bold text-white shadow-sm hover:bg-[#3d5446] transition disabled:opacity-50"
            >
              <Save size={15} />
              {saving
                ? "Saving..."
                : mode === "create"
                  ? "Save Portfolio Project"
                  : "Update Portfolio Project"}
            </button>
          </div>
        </form>

        {/* LIVE CARD PREVIEW */}
        <aside className="lg:col-span-4">
          <div className="sticky top-8 space-y-3 rounded-2xl border border-[#DDE4D9] bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#506B59]">
              <Sparkles size={13} className="text-[#4164E4]" />
              Live Card Preview
            </div>

            <div className="relative flex flex-col gap-4 overflow-hidden rounded-[20px] border border-[#D7E0EF] bg-white p-6 shadow-sm">
              <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#4164E4] via-[#4E88E8] to-[#79AC00]" />
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-[#D7E0EF] bg-gradient-to-br from-[#302E9E] to-[#4164E4] text-white font-extrabold text-xl">
                  {formData.logoUrl && !hasLocalLogoPath ? (
                    <img
                      src={formData.logoUrl}
                      alt={formData.logoAlt || formData.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span>
                      {(formData.title || "G").charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>

                {formData.category && (
                  <span className="rounded-[8px] border border-[#4164E4]/20 bg-[#D9F1FB] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#302E9E]">
                    {formData.category}
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-lg font-bold leading-snug text-[#171A2B]">
                  {formData.title || "Project Title"}
                </h3>
                <p className="mt-1.5 line-clamp-3 text-xs leading-relaxed text-[#475569]">
                  {formData.description ||
                    "Your project summary will appear here across up to three lines."}
                </p>
              </div>

              {parsedTags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {parsedTags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#D7E0EF] bg-[#F2F5FF] px-2 py-0.5 text-[10px] font-semibold text-[#302E9E]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-1 flex items-center justify-between border-t border-[#D7E0EF]/70 pt-3 text-xs font-bold text-[#4164E4]">
                <span className="inline-flex items-center gap-1">
                  <span>View Demo</span>
                  <ArrowUpRight size={13} />
                </span>
                <span className="text-[10px] font-semibold text-[#475569]">
                  {formData.demoMode === "website"
                    ? "Opens Website"
                    : `${formData.workImages.length} Work Images`}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <MediaPickerModal
        isOpen={pickerTarget !== null}
        onClose={() => setPickerTarget(null)}
        allowedType="image"
        defaultCategory="project-gallery"
        title={
          pickerTarget === "work"
            ? "Select Completed Work Image"
            : "Select Portfolio Card Image"
        }
        onSelect={(item) => {
          if (pickerTarget === "work") {
            setFormData((prev) => ({
              ...prev,
              workImages: [...prev.workImages, item.url],
            }));
          } else {
            setFormData((prev) => ({
              ...prev,
              logoUrl: item.url,
              logoAlt: prev.logoAlt || item.name || prev.title,
            }));
          }
          setPickerTarget(null);
        }}
      />
    </div>
  );
}
