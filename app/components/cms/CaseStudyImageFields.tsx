"use client";

import { useState } from "react";
import {
  FolderOpen,
  ImagePlus,
  Images,
  Link2,
  Loader2,
  Plus,
  Upload,
  X,
} from "lucide-react";

import MediaPickerModal from "@/app/components/cms/MediaPickerModal";
import { uploadMediaFile, validateMediaFile } from "@/app/lib/media";

interface CaseStudyImageFieldsProps {
  coverImage: string;
  coverImageAlt: string;
  gallery: string[];
  onChangeCoverImage: (url: string) => void;
  onChangeCoverImageAlt: (alt: string) => void;
  onChangeGallery: (urls: string[]) => void;
}

/**
 * Reusable cover image and visual gallery uploader + media library picker
 * for Case Study create and edit pages.
 */
export function isLocalFilePath(value: string): boolean {
  const trimmed = value.trim();
  return /^[a-zA-Z]:[\\/]/.test(trimmed) || trimmed.toLowerCase().startsWith("file://");
}

export function hasInvalidLocalImages(
  coverImage: string,
  gallery: string[]
): boolean {
  return isLocalFilePath(coverImage) || gallery.some((item) => isLocalFilePath(item));
}

export default function CaseStudyImageFields({
  coverImage,
  coverImageAlt,
  gallery,
  onChangeCoverImage,
  onChangeCoverImageAlt,
  onChangeGallery,
}: CaseStudyImageFieldsProps) {
  const [pickerTarget, setPickerTarget] = useState<"cover" | "gallery" | null>(
    null
  );
  const [uploadingCover, setUploadingCover] = useState(false);
  const [coverProgress, setCoverProgress] = useState(0);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [galleryProgress, setGalleryProgress] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [galleryUrlInput, setGalleryUrlInput] = useState("");

  async function handleDirectCoverUpload(file?: File) {
    if (!file) return;
    setErrorMessage("");

    const validation = validateMediaFile(file);
    if (!validation.valid) {
      setErrorMessage(validation.error || "Invalid image file.");
      return;
    }
    if (!file.type.startsWith("image/")) {
      setErrorMessage("Please select a valid image file (JPG, PNG, WEBP, SVG, AVIF).");
      return;
    }

    try {
      setUploadingCover(true);
      setCoverProgress(10);
      const uploaded = await uploadMediaFile(file, {
        category: "case-study-cover",
        onProgress: (pct) => setCoverProgress(pct),
      });
      onChangeCoverImage(uploaded.url);
    } catch (err: any) {
      console.error("Cover image upload error:", err);
      setErrorMessage(err?.message || "Failed to upload cover image.");
    } finally {
      setUploadingCover(false);
      setCoverProgress(0);
    }
  }

  async function handleDirectGalleryUpload(files: FileList | null) {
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
        setErrorMessage(`"${file.name}" is not an image file.`);
        return;
      }
      validFiles.push(file);
    }

    try {
      setUploadingGallery(true);
      const uploadedUrls: string[] = [];

      for (let i = 0; i < validFiles.length; i++) {
        const file = validFiles[i];
        setGalleryProgress(`Uploading ${i + 1} of ${validFiles.length}...`);
        const uploaded = await uploadMediaFile(file, {
          category: "project-gallery",
        });
        uploadedUrls.push(uploaded.url);
      }

      onChangeGallery([...gallery, ...uploadedUrls]);
    } catch (err: any) {
      console.error("Gallery image upload error:", err);
      setErrorMessage(err?.message || "Failed to upload gallery image.");
    } finally {
      setUploadingGallery(false);
      setGalleryProgress("");
    }
  }

  const hasInvalidLocalCover = isLocalFilePath(coverImage);

  function handleCoverUrlChange(val: string) {
    if (isLocalFilePath(val)) {
      setErrorMessage(
        "Windows/local file paths (like D:\\...) cannot load on the website. Use 'Upload from Device' instead."
      );
    }
    onChangeCoverImage(val);
  }

  function handleAddGalleryUrl() {
    const trimmed = galleryUrlInput.trim();
    if (!trimmed) return;
    if (isLocalFilePath(trimmed)) {
      setErrorMessage(
        "Windows/local file paths (like D:\\...) cannot load on the website. Use 'Upload Gallery Images' instead."
      );
      return;
    }
    onChangeGallery([...gallery, trimmed]);
    setGalleryUrlInput("");
  }

  function handleRemoveGalleryIndex(indexToRemove: number) {
    onChangeGallery(gallery.filter((_, idx) => idx !== indexToRemove));
  }

  return (
    <div className="space-y-6">
      {errorMessage && (
        <div className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700">
          <span>{errorMessage}</span>
          <button
            type="button"
            onClick={() => setErrorMessage("")}
            className="shrink-0 text-red-500 hover:text-red-700"
            aria-label="Dismiss error"
          >
            <X size={14} />
          </button>
        </div>
      )}

      {/* COVER IMAGE SECTION */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="block text-xs font-bold text-[#29382F]">
            Cover Image *
          </label>
          <span className="text-[11px] font-medium text-[#506B59]">
            Upload from device, pick from Media Library, or paste URL
          </span>
        </div>

        {uploadingCover ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#B6CBA9] bg-[#FAFBF9] p-8">
            <Loader2 size={24} className="mb-2 animate-spin text-[#29382F]" />
            <p className="text-xs font-semibold text-[#29382F]">
              Uploading Cover Image... {coverProgress}%
            </p>
          </div>
        ) : !coverImage ? (
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => setPickerTarget("cover")}
              className="group flex flex-col items-center justify-center rounded-xl border border-dashed border-[#B6CBA9] bg-[#FAFBF9] p-6 text-center transition hover:bg-[#EEF3EA]"
            >
              <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-[#E8EEE5] text-[#29382F] transition-transform group-hover:scale-110">
                <FolderOpen size={19} />
              </div>
              <span className="text-xs font-bold text-[#29382F]">
                Choose from Media Library
              </span>
              <span className="mt-0.5 text-[11px] text-[#819080]">
                Pick an existing cloud asset
              </span>
            </button>

            <label className="group flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#B6CBA9] bg-[#FAFBF9] p-6 text-center transition hover:bg-[#EEF3EA]">
              <div className="mb-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-[#E8EEE5] text-[#D78359] transition-transform group-hover:scale-110">
                <ImagePlus size={19} />
              </div>
              <span className="text-xs font-bold text-[#29382F]">
                Upload from Device
              </span>
              <span className="mt-0.5 text-[11px] text-[#819080]">
                JPG, PNG, WEBP, SVG up to 15MB
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  void handleDirectCoverUpload(e.target.files?.[0]);
                  e.target.value = "";
                }}
                className="hidden"
              />
            </label>
          </div>
        ) : (
          <div className="relative overflow-hidden rounded-xl border border-[#DDE4D9] bg-[#FAFBF9]">
            {hasInvalidLocalCover ? (
              <div className="flex h-44 flex-col items-center justify-center gap-2 px-4 text-center">
                <p className="text-xs font-bold text-amber-700">
                  Local file path detected ({coverImage})
                </p>
                <p className="max-w-md text-[11px] text-[#506B59]">
                  Browsers cannot read files from your local D:\ or C:\ drive. Click{" "}
                  <strong>Upload / Replace</strong> below to upload this image directly.
                </p>
              </div>
            ) : (
              <img
                src={coverImage}
                alt={coverImageAlt || "Case study cover preview"}
                className="max-h-80 w-full bg-[#FAFBF9] object-contain"
              />
            )}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DDE4D9] bg-white px-4 py-2.5">
              <span className="text-[11px] font-medium text-[#506B59]">
                Cover Image Controls
              </span>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPickerTarget("cover")}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDE4D9] bg-[#FAFBF9] px-3 py-1.5 text-xs font-semibold text-[#29382F] transition hover:bg-[#EEF3EA]"
                >
                  <FolderOpen size={13} />
                  Media Library
                </button>
                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#D78359] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#c37047]">
                  <Upload size={13} />
                  Upload / Replace Image
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      void handleDirectCoverUpload(e.target.files?.[0]);
                      e.target.value = "";
                    }}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={() => onChangeCoverImage("")}
                  className="inline-flex items-center gap-1 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-red-700"
                >
                  <X size={13} />
                  Remove
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 pt-1 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#506B59]">
              Cover Image URL / Path *
            </label>
            <input
              type="text"
              required
              value={coverImage}
              onChange={(e) => handleCoverUrlChange(e.target.value)}
              placeholder="Uploaded URL or /images/..."
              className="w-full rounded-xl border border-[#DDE4D9] p-3 text-sm focus:border-[#29382F] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#506B59]">
              Cover Image Alt Text
            </label>
            <input
              type="text"
              value={coverImageAlt}
              onChange={(e) => onChangeCoverImageAlt(e.target.value)}
              placeholder="e.g. Dream Decor living room showcase"
              className="w-full rounded-xl border border-[#DDE4D9] p-3 text-sm focus:border-[#29382F] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* PROJECT GALLERY IMAGES SECTION */}
      <div className="space-y-3 border-t border-[#DDE4D9] pt-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Images size={16} className="text-[#D78359]" />
            <span className="text-xs font-bold text-[#29382F]">
              Project Gallery Images (Optional Showcase)
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPickerTarget("gallery")}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DDE4D9] bg-white px-3 py-1.5 text-xs font-bold text-[#29382F] transition hover:bg-[#FAFBF9]"
            >
              <FolderOpen size={13} />
              Pick from Library
            </button>

            <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#29382F] px-3 py-1.5 text-xs font-bold text-white transition hover:bg-[#3d5446]">
              <ImagePlus size={13} />
              {uploadingGallery ? galleryProgress || "Uploading..." : "Upload Gallery Images"}
              <input
                type="file"
                accept="image/*"
                multiple
                disabled={uploadingGallery}
                onChange={(e) => {
                  void handleDirectGalleryUpload(e.target.files);
                  e.target.value = "";
                }}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {gallery.length > 0 && (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {gallery.map((url, idx) => (
              <div
                key={`${url.slice(0, 48)}-${idx}`}
                className="group relative aspect-video overflow-hidden rounded-xl border border-[#DDE4D9] bg-[#FAFBF9]"
              >
                <img
                  src={url}
                  alt={`Gallery preview ${idx + 1}`}
                  className="h-full w-full bg-[#FAFBF9] object-contain"
                />
                <span className="absolute left-2 top-2 rounded-md bg-black/65 px-2 py-0.5 text-[10px] font-bold text-white">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemoveGalleryIndex(idx)}
                  aria-label={`Remove gallery image ${idx + 1}`}
                  className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-red-600/90 text-white shadow-sm transition hover:bg-red-600"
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
              value={galleryUrlInput}
              onChange={(e) => setGalleryUrlInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddGalleryUrl();
                }
              }}
              placeholder="Or paste gallery image URL / path and click Add"
              className="w-full rounded-xl border border-[#DDE4D9] py-2.5 pl-9 pr-3 text-xs focus:border-[#29382F] focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={handleAddGalleryUrl}
            className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-[#DDE4D9] bg-[#FAFBF9] px-3.5 py-2.5 text-xs font-bold text-[#29382F] transition hover:bg-[#EEF3EA]"
          >
            <Plus size={14} />
            Add
          </button>
        </div>
      </div>

      {/* MEDIA PICKER MODAL */}
      <MediaPickerModal
        isOpen={pickerTarget !== null}
        onClose={() => setPickerTarget(null)}
        allowedType="image"
        defaultCategory={
          pickerTarget === "gallery" ? "project-gallery" : "case-study-cover"
        }
        title={
          pickerTarget === "gallery"
            ? "Select Gallery Image"
            : "Select Case Study Cover Image"
        }
        onSelect={(item) => {
          if (pickerTarget === "cover") {
            onChangeCoverImage(item.url);
          } else if (pickerTarget === "gallery") {
            onChangeGallery([...gallery, item.url]);
          }
          setPickerTarget(null);
        }}
      />
    </div>
  );
}
