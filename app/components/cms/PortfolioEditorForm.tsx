"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  FolderOpen,
  ImagePlus,
  Loader2,
  Save,
  Sparkles,
  Upload,
  X,
} from "lucide-react";

import MediaPickerModal from "@/app/components/cms/MediaPickerModal";
import { isLocalFilePath } from "@/app/components/cms/CaseStudyImageFields";
import { uploadMediaFile, validateMediaFile } from "@/app/lib/media";
import { PORTFOLIO_CATEGORIES } from "@/app/lib/portfolio";

export interface PortfolioFormValues {
  title: string;
  category: string;
  description: string;
  tagsInput: string;
  logoUrl: string;
  demoUrl: string;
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
 * Streamlined Portfolio CMS form with only Title, Category, Description,
 * Cover Image upload, Tags, Live Link, and Visibility controls.
 */
export default function PortfolioEditorForm({
  mode,
  initialValues,
  onSubmit,
}: PortfolioEditorFormProps) {
  const [formData, setFormData] = useState<PortfolioFormValues>({
    title: initialValues?.title || "",
    category: initialValues?.category || PORTFOLIO_CATEGORIES[0],
    description: initialValues?.description || "",
    tagsInput: initialValues?.tagsInput || "",
    logoUrl: initialValues?.logoUrl || "",
    demoUrl: initialValues?.demoUrl || "",
    featured: Boolean(initialValues?.featured),
    status: initialValues?.status === "draft" ? "draft" : "published",
    order: typeof initialValues?.order === "number" ? initialValues.order : 10,
  });

  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const parsedTags = formData.tagsInput
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const hasLocalImagePath = isLocalFilePath(formData.logoUrl);

  async function handleCoverUpload(file?: File) {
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
      setUploadingCover(true);
      setUploadProgress(15);
      const uploaded = await uploadMediaFile(file, {
        category: "project-gallery",
        onProgress: (pct) => setUploadProgress(pct),
      });
      setFormData((prev) => ({
        ...prev,
        logoUrl: uploaded.url,
      }));
    } catch (err: any) {
      console.error("Portfolio cover image upload error:", err);
      setErrorMessage(err?.message || "Failed to upload cover image.");
    } finally {
      setUploadingCover(false);
      setUploadProgress(0);
    }
  }

  async function handleFormSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMessage("");

    if (!formData.title.trim() || !formData.description.trim()) {
      setErrorMessage("Please enter a project title and description.");
      return;
    }

    if (hasLocalImagePath) {
      setErrorMessage(
        "Local file paths (like D:\\...) cannot load online. Please upload an image from your device."
      );
      return;
    }

    try {
      setSaving(true);
      await onSubmit({
        ...formData,
        title: formData.title.trim(),
        category: formData.category.trim() || PORTFOLIO_CATEGORIES[0],
        description: formData.description.trim(),
        logoUrl: formData.logoUrl.trim(),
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
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#506B59] transition hover:text-[#29382F]"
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
          Add title, description, cover image, tags, live link, and visibility.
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
        <form onSubmit={handleFormSubmit} className="space-y-6 lg:col-span-8">
          <div className="space-y-5 rounded-2xl border border-[#DDE4D9] bg-white p-6 shadow-sm sm:p-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#29382F]">
                  Title *
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, title: e.target.value }))
                  }
                  placeholder="e.g. Dream Decor Interior"
                  className="w-full rounded-xl border border-[#DDE4D9] p-3 text-sm focus:border-[#29382F] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#29382F]">
                  Category
                </label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      category: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-[#DDE4D9] bg-white p-3 text-sm focus:border-[#29382F] focus:outline-none"
                >
                  {PORTFOLIO_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                  {!PORTFOLIO_CATEGORIES.includes(formData.category) &&
                    formData.category && (
                      <option value={formData.category}>
                        {formData.category}
                      </option>
                    )}
                </select>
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
                placeholder="Short summary of the project..."
                className="w-full rounded-xl border border-[#DDE4D9] p-3 text-sm focus:border-[#29382F] focus:outline-none"
              />
            </div>

            {/* COVER IMAGE UPLOADER */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-[#29382F]">
                Cover Image
              </label>

              {uploadingCover ? (
                <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#B6CBA9] bg-[#FAFBF9] p-8">
                  <Loader2
                    size={24}
                    className="mb-2 animate-spin text-[#29382F]"
                  />
                  <p className="text-xs font-semibold text-[#29382F]">
                    Uploading Cover Image... {uploadProgress}%
                  </p>
                </div>
              ) : !formData.logoUrl ? (
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => setPickerOpen(true)}
                    className="group flex flex-col items-center justify-center rounded-xl border border-dashed border-[#B6CBA9] bg-[#FAFBF9] p-6 text-center transition hover:bg-[#EEF3EA]"
                  >
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#E8EEE5] text-[#29382F] transition-transform group-hover:scale-110">
                      <FolderOpen size={18} />
                    </div>
                    <span className="text-xs font-bold text-[#29382F]">
                      Choose from Media Library
                    </span>
                    <span className="mt-0.5 text-[11px] text-[#819080]">
                      Pick existing image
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
                        void handleCoverUpload(e.target.files?.[0]);
                        e.target.value = "";
                      }}
                      className="hidden"
                    />
                  </label>
                </div>
              ) : (
                <div className="overflow-hidden rounded-xl border border-[#DDE4D9] bg-[#FAFBF9]">
                  {hasLocalImagePath ? (
                    <div className="p-6 text-center text-xs font-semibold text-amber-700">
                      Local path ({formData.logoUrl}) cannot render online. Use
                      Replace Image below.
                    </div>
                  ) : (
                    <img
                      src={formData.logoUrl}
                      alt={formData.title || "Cover preview"}
                      className="max-h-56 w-full bg-[#FAFBF9] object-contain"
                    />
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DDE4D9] bg-white px-4 py-2.5">
                    <span className="text-[11px] font-medium text-[#506B59]">
                      Cover Image
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setPickerOpen(true)}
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
                            void handleCoverUpload(e.target.files?.[0]);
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

              <input
                type="text"
                value={formData.logoUrl}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, logoUrl: e.target.value }))
                }
                placeholder="Or paste cover image URL / path"
                className="w-full rounded-xl border border-[#DDE4D9] p-3 text-sm focus:border-[#29382F] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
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

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#29382F]">
                  Live Link *
                </label>
                <input
                  type="text"
                  required
                  value={formData.demoUrl}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, demoUrl: e.target.value }))
                  }
                  placeholder="https://clientwebsite.com"
                  className="w-full rounded-xl border border-[#DDE4D9] p-3 text-sm focus:border-[#29382F] focus:outline-none"
                />
              </div>
            </div>

            {/* VISIBILITY & ORDER */}
            <div className="grid grid-cols-1 gap-4 border-t border-[#DDE4D9] pt-5 sm:grid-cols-3">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#29382F]">
                  Visibility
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
                  <option value="published">Published (Visible)</option>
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
              className="rounded-xl border border-[#DDE4D9] bg-white px-6 py-3 text-xs font-bold text-[#29382F] transition hover:bg-gray-50"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={saving || uploadingCover}
              className="inline-flex items-center gap-2 rounded-xl bg-[#29382F] px-7 py-3 text-xs font-bold text-white shadow-sm transition hover:bg-[#3d5446] disabled:opacity-50"
            >
              <Save size={15} />
              {saving
                ? "Saving..."
                : mode === "create"
                  ? "Publish Project"
                  : "Save Changes"}
            </button>
          </div>
        </form>

        {/* LIVE CARD PREVIEW */}
        <aside className="lg:col-span-4">
          <div className="sticky top-8 space-y-3 rounded-2xl border border-[#DDE4D9] bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#506B59]">
              <Sparkles size={13} className="text-[#4164E4]" />
              Card Preview
            </div>

            <div className="relative flex flex-col gap-4 overflow-hidden rounded-[20px] border border-[#D7E0EF] bg-white p-6 shadow-sm">
              <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#4164E4] via-[#4E88E8] to-[#79AC00]" />
              <div className="flex items-center justify-between gap-3">
                <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-[#D7E0EF] bg-gradient-to-br from-[#302E9E] to-[#4164E4] text-xl font-extrabold text-white">
                  {formData.logoUrl && !hasLocalImagePath ? (
                    <img
                      src={formData.logoUrl}
                      alt={formData.title}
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
                    "Your project description will appear here."}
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
                  {formData.status === "published" ? "Visible" : "Draft"}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <MediaPickerModal
        isOpen={pickerOpen}
        onClose={() => setPickerOpen(false)}
        allowedType="image"
        defaultCategory="project-gallery"
        title="Select Portfolio Cover Image"
        onSelect={(item) => {
          setFormData((prev) => ({
            ...prev,
            logoUrl: item.url,
          }));
          setPickerOpen(false);
        }}
      />
    </div>
  );
}
