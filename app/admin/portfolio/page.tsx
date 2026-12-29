"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Database,
  ExternalLink,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from "lucide-react";

import {
  PortfolioItem,
  deletePortfolioItem,
  getAllPortfolioItems,
  seedInitialPortfolioItems,
  updatePortfolioItem,
} from "@/app/lib/portfolio";

export default function AdminPortfolioPage() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [seeding, setSeeding] = useState(false);
  const [actionId, setActionId] = useState<string | null>(null);

  async function fetchItems() {
    try {
      setLoading(true);
      const data = await getAllPortfolioItems();
      setItems(data);
    } catch (err) {
      console.error("Failed to fetch portfolio items:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchItems();
  }, []);

  async function handleSeedPortfolio() {
    if (
      !confirm(
        "Sync the 8 default Growth Enzyme portfolio projects into Firestore?"
      )
    ) {
      return;
    }
    try {
      setSeeding(true);
      await seedInitialPortfolioItems();
      await fetchItems();
      alert("Portfolio items synced to Firestore successfully!");
    } catch (err) {
      console.error(err);
      alert("Error syncing portfolio data.");
    } finally {
      setSeeding(false);
    }
  }

  async function handleToggleStatus(item: PortfolioItem) {
    const newStatus = item.status === "published" ? "draft" : "published";
    try {
      setActionId(item.id);
      await updatePortfolioItem(item.id, { status: newStatus });
      setItems((prev) =>
        prev.map((p) => (p.id === item.id ? { ...p, status: newStatus } : p))
      );
    } catch (err) {
      console.error(err);
      alert("Could not update portfolio status.");
    } finally {
      setActionId(null);
    }
  }

  async function handleToggleFeatured(item: PortfolioItem) {
    try {
      setActionId(item.id);
      await updatePortfolioItem(item.id, { featured: !item.featured });
      setItems((prev) =>
        prev.map((p) =>
          p.id === item.id ? { ...p, featured: !item.featured } : p
        )
      );
    } catch (err) {
      console.error(err);
      alert("Could not toggle featured state.");
    } finally {
      setActionId(null);
    }
  }

  async function handleDelete(item: PortfolioItem) {
    if (!confirm(`Delete "${item.title}"? This action cannot be undone.`)) {
      return;
    }
    try {
      setActionId(item.id);
      await deletePortfolioItem(item.id);
      setItems((prev) => prev.filter((p) => p.id !== item.id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete portfolio project.");
    } finally {
      setActionId(null);
    }
  }

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(items.map((item) => item.category).filter(Boolean))
    );
    return ["All", ...unique];
  }, [items]);

  const filteredItems = items.filter((item) => {
    const matchCategory =
      categoryFilter === "All" || item.category === categoryFilter;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      (item.client || "").toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.tags.some((t) => t.toLowerCase().includes(q));
    return matchCategory && matchSearch;
  });

  return (
    <div className="space-y-8 pb-20">
      {/* HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1
            className="text-2xl font-bold text-[#29382F] sm:text-3xl"
            style={{ fontFamily: "var(--font-heading), Georgia, serif" }}
          >
            Portfolio Projects
          </h1>
          <p className="mt-1 text-sm text-[#506B59]">
            Upload logos, set project tags, and publish live portfolio showcases
            for /portfolio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleSeedPortfolio}
            disabled={seeding}
            className="inline-flex items-center gap-2 rounded-xl border border-[#DDE4D9] bg-white px-4 py-2.5 text-xs font-bold text-[#29382F] shadow-xs transition hover:bg-gray-50 disabled:opacity-50"
          >
            <Database size={14} className="text-[#506B59]" />
            {seeding ? "Syncing..." : "Sync Default Portfolio"}
          </button>

          <Link
            href="/portfolio"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDE4D9] bg-white px-4 py-2.5 text-xs font-bold text-[#29382F] shadow-xs transition hover:bg-gray-50"
          >
            <ExternalLink size={14} />
            View Live Page
          </Link>

          <Link
            href="/admin/portfolio/create"
            className="inline-flex items-center gap-2 rounded-xl bg-[#29382F] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#3d5446]"
          >
            <Plus size={15} />
            Add Portfolio Project
          </Link>
        </div>
      </div>

      {/* FILTERS */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#DDE4D9] bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                categoryFilter === cat
                  ? "bg-[#29382F] text-white"
                  : "bg-[#F4F7F2] text-[#506B59] hover:bg-[#E6EDE2]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            size={15}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#819080]"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects or tags..."
            className="w-full rounded-xl border border-[#DDE4D9] py-2 pl-9 pr-4 text-xs font-medium text-[#29382F] focus:border-[#29382F] focus:outline-none"
          />
        </div>
      </div>

      {/* TABLE */}
      {loading ? (
        <div className="rounded-2xl border border-[#DDE4D9] bg-white py-20 text-center">
          <div className="mx-auto h-7 w-7 animate-spin rounded-full border-2 border-gray-300 border-t-[#29382F]" />
          <p className="mt-3 text-xs font-semibold text-[#506B59]">
            Loading portfolio projects...
          </p>
        </div>
      ) : filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-[#DDE4D9] bg-white py-16 text-center">
          <Briefcase size={32} className="mx-auto text-[#819080]" />
          <p className="mt-3 text-sm font-bold text-[#29382F]">
            No portfolio projects found
          </p>
          <p className="mt-1 text-xs text-[#506B59]">
            Click &ldquo;Add Portfolio Project&rdquo; or sync the default list.
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#DDE4D9] bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#EFEFEA] bg-[#FAF9F5] text-[11px] font-bold uppercase tracking-wider text-[#506B59]">
                  <th className="py-3.5 px-6">Project</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Tags</th>
                  <th className="py-3.5 px-4">Featured</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFEFEA]">
                {filteredItems.map((item) => (
                  <tr key={item.id} className="transition hover:bg-[#FAF9F5]">
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-gradient-to-br from-[#302E9E] to-[#4164E4] text-white font-bold">
                          {item.logoUrl ? (
                            <img
                              src={item.logoUrl}
                              alt={item.logoAlt || item.title}
                              className="h-full w-full object-cover"
                            />
                          ) : (
                            <span>{item.title.charAt(0).toUpperCase()}</span>
                          )}
                        </div>
                        <div className="min-w-0 max-w-xs">
                          <p className="truncate text-sm font-bold text-[#29382F]">
                            {item.title}
                          </p>
                          <p className="mt-0.5 truncate text-xs text-[#506B59]">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <span className="inline-block rounded-lg bg-[#EEF5EB] px-2.5 py-1 text-[11px] font-semibold text-[#29382F]">
                        {item.category}
                      </span>
                    </td>

                    <td className="py-4 px-4">
                      <div className="flex flex-wrap gap-1 max-w-[200px]">
                        {item.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-gray-100 px-2 py-0.5 text-[10px] font-semibold text-gray-600"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <button
                        type="button"
                        onClick={() => handleToggleFeatured(item)}
                        disabled={actionId === item.id}
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold transition ${
                          item.featured
                            ? "bg-[#D78359] text-white"
                            : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                        }`}
                      >
                        <Sparkles size={11} />
                        {item.featured ? "Featured" : "Standard"}
                      </button>
                    </td>

                    <td className="py-4 px-4">
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(item)}
                        disabled={actionId === item.id}
                        className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider transition ${
                          item.status === "published"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}
                      >
                        {item.status}
                      </button>
                    </td>

                    <td className="py-4 px-6 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          href={`/admin/portfolio/edit/${item.id}`}
                          className="rounded-lg p-2 text-[#506B59] hover:bg-[#EEF5EB] hover:text-[#29382F] transition"
                          title="Edit project"
                        >
                          <Pencil size={15} />
                        </Link>
                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          disabled={actionId === item.id}
                          className="rounded-lg p-2 text-red-500 hover:bg-red-50 hover:text-red-700 transition disabled:opacity-50"
                          title="Delete project"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
