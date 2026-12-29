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

    await createPortfolioItem({
      title: values.title,
      category: values.category,
      description: values.description,
      tags,
      logoUrl: values.logoUrl,
      demoUrl: values.demoUrl,
      demoMode: "website",
      workImages: values.logoUrl ? [values.logoUrl] : [],
      workHighlights: [],
      featured: values.featured,
      status: values.status,
      order: values.order,
    });

    router.push("/admin/portfolio");
  }

  return <PortfolioEditorForm mode="create" onSubmit={handleCreate} />;
}
