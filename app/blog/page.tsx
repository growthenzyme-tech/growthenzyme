"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
    Search,
    CalendarDays,
    ArrowDown,
} from "lucide-react";

import {
    getPublishedBlogs,
    getMediaById,
} from "@/app/lib/blog";

import { getGeneralSettings } from "@/app/lib/settings";
import Footer from "@/app/components/sections/Footer";

type Blog = {
    id: string;
    title?: string;
    slug?: string;
    excerpt?: string;
    category?: string;
    coverImageId?: string;
    coverImage?: string | null;
    authorName?: string;
    createdAt?: any;
    publishedAt?: any;
};

export default function BlogPage() {
    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [activeCategory, setActiveCategory] = useState("All");
    const [search, setSearch] = useState("");
    const [featuredBlogId, setFeaturedBlogId] = useState("");
    const [visibleCount, setVisibleCount] = useState(4);

    // Fetch published blogs and the admin-selected Lead Article
    useEffect(() => {
        async function fetchBlogs() {
            try {
                const data = await getPublishedBlogs();

                try {
                    const settings = await getGeneralSettings();
                    setFeaturedBlogId(settings.featuredBlogId || "");
                } catch (settingsError) {
                    console.error("Error fetching blog settings:", settingsError);
                }

                const blogsWithImages = await Promise.all(
                    data.map(async (blog: any) => {
                        try {
                            const coverImage = blog.coverImageId
                                ? await getMediaById(blog.coverImageId)
                                : null;

                            return { ...blog, coverImage };
                        } catch (imageError) {
                            console.error("Cover image error:", imageError);
                            return { ...blog, coverImage: null };
                        }
                    })
                );

                setBlogs(blogsWithImages as Blog[]);
            } catch (err) {
                console.error("Error fetching published blogs:", err);
                setError("Unable to load articles at the moment.");
            } finally {
                setLoading(false);
            }
        }

        fetchBlogs();
    }, []);

    useEffect(() => {
        setVisibleCount(4);
    }, [activeCategory, search]);

    // Format Firebase dates
    function formatDate(timestamp: any) {
        if (!timestamp) return "";

        const date = timestamp?.toDate
            ? timestamp.toDate()
            : new Date(timestamp);

        if (Number.isNaN(date.getTime())) return "";

        return date.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        });
    }

    // Generate categories dynamically
    const categories = useMemo(() => {
        const uniqueCategories = Array.from(
            new Set(
                blogs
                    .map((blog) => blog.category)
                    .filter((category): category is string => Boolean(category))
            )
        );

        return ["All", ...uniqueCategories];
    }, [blogs]);

    // Category and search filtering
    const filteredBlogs = useMemo(() => {
        return blogs.filter((blog) => {
            const matchesCategory =
                activeCategory === "All" ||
                blog.category === activeCategory;

            const searchText = search.toLowerCase();

            const matchesSearch =
                (blog.title || "").toLowerCase().includes(searchText) ||
                (blog.excerpt || "").toLowerCase().includes(searchText) ||
                (blog.category || "").toLowerCase().includes(searchText);

            return matchesCategory && matchesSearch;
        });
    }, [blogs, activeCategory, search]);

    // Admin-selected Lead Article
    const leadBlog = filteredBlogs.find(
        (blog) => blog.id === featuredBlogId
    );

    // All other articles
    const remainingBlogs = leadBlog
        ? filteredBlogs.filter((blog) => blog.id !== leadBlog.id)
        : filteredBlogs;

    // Sort Latest Articles by newest publication date
    const sortedLatestBlogs = useMemo(() => {
        return [...remainingBlogs].sort((a, b) => {
            const getDate = (blog: Blog) => {
                const timestamp = blog.publishedAt || blog.createdAt;
                if (!timestamp) return 0;
                const date = timestamp?.toDate
                    ? timestamp.toDate()
                    : new Date(timestamp);
                return date.getTime() || 0;
            };

            return getDate(b) - getDate(a);
        });
    }, [remainingBlogs]);

    // Top 2 featured cards for the top cream 2-column row (matching reference)
    const topFeaturedBlogs = useMemo(() => {
        if (leadBlog) {
            return [leadBlog, ...sortedLatestBlogs.slice(0, 1)];
        }
        return sortedLatestBlogs.slice(0, 2);
    }, [leadBlog, sortedLatestBlogs]);

    // Remaining articles for the sky-blue 4-column grid below
    const gridBlogs = useMemo(() => {
        return leadBlog
            ? sortedLatestBlogs.slice(1)
            : sortedLatestBlogs.slice(2);
    }, [leadBlog, sortedLatestBlogs]);

    // Display 4 articles initially
    const visibleBlogs = gridBlogs.slice(0, visibleCount);
    const remainingCount = Math.max(0, gridBlogs.length - visibleCount);

    return (
        <>
            <main className="bl min-h-screen overflow-hidden bg-surface-neutral text-text">
                <style>{`
                    @import url('https://fonts.cdnfonts.com/css/proxima-nova-2');
                    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
                    .bl, .bl * { font-family: 'Proxima Nova', 'proxima-nova', 'Plus Jakarta Sans', system-ui, sans-serif; }
                    .bl-magnify {
                        transition: transform 240ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms ease, color 200ms ease, box-shadow 240ms ease;
                    }
                    .bl-magnify:hover {
                        transform: scale(1.06);
                    }
                    .bl-magnify:active {
                        transform: scale(0.97);
                    }
                `}</style>

                {/* ================= TOP FILTER BAR ONLY (Category Pills + Search, 16px) ================= */}
                <section
                    id="blog-feed"
                    className="bg-surface-neutral px-6 pb-8 pt-24 sm:px-10 sm:pt-28 lg:px-16"
                >
                    <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 lg:flex-row">
                        {/* Category Filter Pills (16px) matching reference */}
                        <div className="flex flex-wrap items-center justify-center gap-2.5">
                            {categories.map((category) => {
                                const isActive = activeCategory === category;
                                return (
                                    <button
                                        key={category}
                                        type="button"
                                        onClick={() => setActiveCategory(category)}
                                        className={`bl-magnify cursor-pointer rounded-[8px] px-4 py-2 text-[16px] font-medium tracking-[-0.01em] ${
                                            isActive
                                                ? "bg-brand-blue font-semibold text-on-blue shadow-sm"
                                                : "border border-control-border bg-surface-white text-text hover:border-brand-indigo hover:text-brand-indigo"
                                        } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus`}
                                    >
                                        {category}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Search Input (16px) */}
                        <div className="relative w-full max-w-[300px]">
                            <Search
                                size={17}
                                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-brand-indigo"
                            />
                            <input
                                type="text"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search articles..."
                                className="w-full rounded-[10px] border border-control-border bg-surface-white py-2.5 pl-10 pr-4 text-[16px] text-text outline-none transition-colors placeholder:text-text-muted focus:border-focus focus:ring-2 focus:ring-focus focus:ring-offset-2 focus:ring-offset-surface-neutral"
                            />
                        </div>
                    </div>
                </section>

                {/* ================= BLOG CONTENT ================= */}
                {loading ? (
                    <section className="bg-surface-neutral px-6 py-28 text-center">
                        <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-surface-cyan border-t-brand-blue" />
                        <p className="mt-4 text-[14px] text-text-muted">
                            Loading articles...
                        </p>
                    </section>
                ) : error ? (
                    <section className="bg-surface-neutral px-6 py-28 text-center">
                        <p className="text-sm font-medium text-error">{error}</p>
                    </section>
                ) : filteredBlogs.length === 0 ? (
                    <section className="bg-surface-neutral px-6 py-28 text-center">
                        <h2 className="text-3xl font-extrabold tracking-[-0.02em] text-brand-blue sm:text-4xl">
                            No articles found
                        </h2>

                        <p className="mt-3 text-[14px] text-text-muted">
                            Try another category or search term.
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setActiveCategory("All");
                            }}
                            className="bl-magnify mt-6 cursor-pointer rounded-[10px] bg-brand-lime px-6 py-3 text-[12px] font-bold text-text hover:bg-brand-green hover:text-on-blue active:bg-brand-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                        >
                            Clear Filters
                        </button>
                    </section>
                ) : (
                    <>
                        {/* ================= TOP 2 FEATURED CARDS (Smooth Gradient Cream -> Sky Blue) ================= */}
                        <section
                            className="px-6 pb-14 pt-2 sm:px-10 lg:px-16"
                            style={{
                                background:
                                    "linear-gradient(180deg, var(--surface-neutral) 0%, var(--surface-neutral) 45%, var(--surface-cyan-light) 76%, var(--surface-cyan) 100%)",
                            }}
                        >
                            <div className="mx-auto max-w-[1440px]">
                                <div className="grid grid-cols-1 gap-x-7 gap-y-10 lg:grid-cols-2">
                                    {topFeaturedBlogs.map((blog, idx) => (
                                        <article key={blog.id} className="group flex min-w-0 flex-col">
                                            {/* Large Rounded 16:10 Image */}
                                            <Link
                                                href={`/blog/${blog.slug || blog.id}`}
                                                className="relative block aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-surface-cyan focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                                            >
                                                {blog.coverImage ? (
                                                    <img
                                                        src={blog.coverImage}
                                                        alt={blog.title || "Featured article"}
                                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                                    />
                                                ) : (
                                                    <div className="flex h-full items-center justify-center bg-surface-cyan text-sm font-bold text-brand-indigo">
                                                        {idx === 0 && leadBlog ? "Featured Article" : "GrowthEnzyme"}
                                                    </div>
                                                )}
                                            </Link>

                                            {/* Category Pill + Bold Title + 22px Description under image */}
                                            <div className="mt-4 flex flex-col items-start">
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="inline-flex rounded-[6px] bg-brand-lime px-2.5 py-1 text-[12px] font-semibold text-text">
                                                        {blog.category || (idx === 0 && leadBlog ? "Featured Article" : "Insights")}
                                                    </span>
                                                    {idx === 0 && leadBlog && (
                                                        <span className="inline-flex rounded-[6px] bg-surface-cyan-light px-2.5 py-1 text-[12px] font-semibold text-brand-indigo">
                                                            Editor&apos;s Pick
                                                        </span>
                                                    )}
                                                </div>

                                                <Link
                                                    href={`/blog/${blog.slug || blog.id}`}
                                                    className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                                                >
                                                    <h2 className="mt-2.5 text-[20px] font-bold leading-[1.3] tracking-[-0.02em] text-text transition-colors group-hover:text-brand-indigo md:text-[22px]">
                                                        {blog.title}
                                                    </h2>

                                                    <p className="mt-2 line-clamp-3 text-[15px] font-normal leading-[1.55] tracking-[-0.01em] text-text-muted md:text-[16px]">
                                                        {blog.excerpt || "Discover our latest insights and ideas."}
                                                    </p>
                                                </Link>

                                                <div className="mt-4 flex flex-wrap items-center gap-4 text-[12px] font-medium text-text-muted">
                                                    <span className="inline-flex items-center gap-1.5">
                                                        <CalendarDays size={13} className="text-brand-indigo" />
                                                        {formatDate(blog.publishedAt || blog.createdAt)}
                                                    </span>

                                                    {blog.authorName && (
                                                        <span>By {blog.authorName}</span>
                                                    )}
                                                </div>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* ================= LATEST ARTICLES GRID (Seamless Sky Blue Continuation) ================= */}
                        <section
                            className="w-full px-6 py-14 sm:px-10 md:py-16 lg:px-16"
                            style={{
                                background:
                                    "linear-gradient(180deg, var(--surface-cyan) 0%, var(--surface-cyan-light) 85%, var(--surface-cyan) 100%)",
                            }}
                        >
                            <div className="mx-auto max-w-[1440px]">
                                {/* Section Heading */}
                                <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                                    <div>
                                        <p className="mb-2 flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-brand-indigo">
                                            <span className="h-1.5 w-1.5 rounded-full bg-brand-lime" />
                                            Explore Our Journal
                                        </p>

                                        <h2 className="text-[32px] font-extrabold leading-[1.05] tracking-[-0.03em] text-brand-indigo sm:text-[42px]">
                                            Latest Articles.
                                        </h2>
                                    </div>

                                    <span className="inline-flex w-fit rounded-[6px] bg-surface-white px-3 py-1 text-[12px] font-bold text-text">
                                        {gridBlogs.length} Articles
                                    </span>
                                </div>

                                {/* 4-Column Articles Grid matching Images 2 & 3 */}
                                {gridBlogs.length === 0 ? (
                                    <div className="rounded-[20px] bg-surface-white px-6 py-16 text-center">
                                        <p className="text-xl font-bold text-text">
                                            No more articles to display.
                                        </p>
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                                        {visibleBlogs.map((blog) => (
                                            <article
                                                key={blog.id}
                                                className="group flex min-w-0 flex-col"
                                            >
                                                {/* Rounded Image with Top-Left Lime Category Pill */}
                                                <Link
                                                    href={`/blog/${blog.slug || blog.id}`}
                                                    className="relative block aspect-[16/10] w-full overflow-hidden rounded-[14px] bg-surface-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                                                >
                                                    {blog.coverImage ? (
                                                        <img
                                                            src={blog.coverImage}
                                                            alt={blog.title || "Blog article"}
                                                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                                                        />
                                                    ) : (
                                                        <div className="flex h-full items-center justify-center bg-brand-blue/10 text-xs font-bold text-brand-indigo">
                                                            GrowthEnzyme
                                                        </div>
                                                    )}

                                                    <span className="absolute left-3 top-3 rounded-[6px] bg-brand-lime px-2.5 py-1 text-[11px] font-semibold leading-none text-text">
                                                        {blog.category || "Insights"}
                                                    </span>
                                                </Link>

                                                {/* Card Body directly below image */}
                                                <div className="mt-3.5 flex flex-1 flex-col">
                                                    <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-medium text-text-muted">
                                                        <CalendarDays size={11} />
                                                        {formatDate(blog.publishedAt || blog.createdAt)}
                                                    </div>

                                                    <Link
                                                        href={`/blog/${blog.slug || blog.id}`}
                                                        className="block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                                                    >
                                                        <h3 className="line-clamp-2 text-[20px] font-bold leading-[1.3] tracking-[-0.02em] text-text transition-colors duration-200 group-hover:text-brand-indigo md:text-[22px]">
                                                            {blog.title}
                                                        </h3>

                                                        <p className="mt-2 line-clamp-3 text-[15px] leading-[1.55] text-text-muted md:text-[16px]">
                                                            {blog.excerpt}
                                                        </p>
                                                    </Link>
                                                </div>
                                            </article>
                                        ))}
                                    </div>
                                )}

                                {/* Centered Lime Show More / View More Articles Button matching Image 3 */}
                                {gridBlogs.length > visibleCount && (
                                    <div className="mt-12 flex justify-center sm:mt-14">
                                        <button
                                            type="button"
                                            onClick={() => setVisibleCount((current) => current + 4)}
                                            className="bl-magnify inline-flex cursor-pointer items-center gap-2.5 rounded-[10px] bg-brand-lime px-7 py-3.5 text-[13px] font-bold tracking-[-0.01em] text-text shadow-sm hover:bg-brand-green hover:text-on-blue active:bg-brand-forest focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
                                        >
                                            <span>
                                                View More Articles [{remainingCount}]
                                            </span>
                                            <ArrowDown size={15} strokeWidth={2.4} />
                                        </button>
                                    </div>
                                )}
                            </div>
                        </section>
                    </>
                )}
            </main>
            <Footer />
        </>
    );
}
