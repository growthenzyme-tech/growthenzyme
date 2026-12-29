"use client";

import { useRouter } from "next/navigation";
import PortfolioEditorForm, {
  PortfolioFormValues,
} from "@/app/components/cms/PortfolioEditorForm";
import { createPortfolioItem } from "@/app/lib/portfolio";

export default function CreatePortfolioPage() {
  const router = useRouter();

  async function handleCreate(values: PortfolioFormValues) {
    const tags = values.tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const workHighlights = values.workHighlightsInput
      .split("\n")
      .map((h) => h.trim())
      .filter(Boolean);

    await createPortfolioItem({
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

  return <PortfolioEditorForm mode="create" onSubmit={handleCreate} />;
}
