"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import PortfolioEditorForm, {
  PortfolioFormValues,
} from "@/app/components/cms/PortfolioEditorForm";
import {
  PortfolioItem,
  getPortfolioItemById,
  updatePortfolioItem,
} from "@/app/lib/portfolio";

export default function EditPortfolioPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;

  const [item, setItem] = useState<PortfolioItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadItem() {
      if (!id) return;
      try {
        setLoading(true);
        const data = await getPortfolioItemById(id);
        setItem(data);
      } catch (err) {
        console.error("Failed to load portfolio item:", err);
      } finally {
        setLoading(false);
      }
    }
    loadItem();
  }, [id]);

  async function handleUpdate(values: PortfolioFormValues) {
    const tags = values.tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const workHighlights = values.workHighlightsInput
      .split("\n")
      .map((h) => h.trim())
      .filter(Boolean);

    await updatePortfolioItem(id, {
      title: values.title,
      client: values.client,
      category: values.category,
      description: values.description,
      tags,
      logoUrl: values.logoUrl,
      logoAlt: values.logoAlt,
      demoUrl: values.demoUrl,
      demoMode: values.demoMode,
      workImages: values.workImages,
      workHighlights,
      featured: values.featured,
      status: values.status,
      order: values.order,
    });

    router.push("/admin/portfolio");
  }

  if (loading) {
    return (
      <div className="py-20 text-center">
        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-[#29382F]" />
        <p className="mt-3 text-xs font-semibold text-gray-500">
          Loading portfolio item...
        </p>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="py-20 text-center text-sm font-semibold text-gray-500">
        Portfolio project not found.
      </div>
    );
  }

  return (
    <PortfolioEditorForm
      mode="edit"
      initialValues={{
        title: item.title,
        client: item.client || "",
        category: item.category,
        description: item.description,
        tagsInput: item.tags.join(", "),
        logoUrl: item.logoUrl,
        logoAlt: item.logoAlt || "",
        demoUrl: item.demoUrl,
        demoMode: item.demoMode,
        workImages: item.workImages,
        workHighlightsInput: item.workHighlights.join("\n"),
        featured: item.featured,
        status: item.status,
        order: item.order,
      }}
      onSubmit={handleUpdate}
    />
  );
}
