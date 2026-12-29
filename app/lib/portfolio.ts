import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { db } from "./firebase";

export type PortfolioDemoMode = "website" | "showcase";

export interface PortfolioItem {
  id: string;
  title: string;
  client?: string;
  category: string;
  description: string;
  tags: string[];
  logoUrl: string;
  logoAlt?: string;
  demoUrl: string;
  demoMode: PortfolioDemoMode;
  workImages: string[];
  workHighlights: string[];
  featured: boolean;
  status: "published" | "draft";
  order: number;
  createdAt?: any;
  updatedAt?: any;
}

export const PORTFOLIO_CATEGORIES = [
  "Performance Marketing",
  "Web Design & Dev",
  "Business Automation",
  "Brand & Creative",
  "SEO & Content",
  "SaaS & Platforms",
  "E-Commerce",
];

export const INITIAL_PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: "pf-dream-decor",
    title: "Dream Decor Interior Growth Engine",
    client: "Dream Decor",
    category: "Performance Marketing",
    description:
      "Full-funnel Meta Ads, short-form interior reels, and WhatsApp lead qualification system built to convert high-intent homeowners into showroom consultations.",
    tags: ["Meta Ads", "Lead Funnel", "Reels", "WhatsApp CRM"],
    logoUrl: "/images/dream-decor-curved-4k.jpg",
    logoAlt: "Dream Decor Interior showcase",
    demoUrl: "/case-studies/dream-decor",
    demoMode: "showcase",
    workImages: [
      "/images/dream-decor-curved-4k.jpg",
      "/images/dream-decor-living-4k.jpg",
      "/images/service3.png",
    ],
    workHighlights: [
      "4.2x qualified consultation growth via Meta lead campaigns",
      "Automated WhatsApp instant brochure & booking flow",
      "High-retention architectural reel creatives",
    ],
    featured: true,
    status: "published",
    order: 1,
  },
  {
    id: "pf-big-toyz",
    title: "Big Toyz Luxury Auto Showroom",
    client: "Big Toyz",
    category: "Web Design & Dev",
    description:
      "High-converting digital vehicle showcase with targeted buyer acquisition campaigns and instant inquiry routing for pre-owned luxury cars.",
    tags: ["Next.js", "Meta Ads", "Inventory UI", "Lead Gen"],
    logoUrl: "/images/big-toyz-4k.jpg",
    logoAlt: "Big Toyz Luxury Auto showcase",
    demoUrl: "/case-studies/big-toyz-preowned-cars",
    demoMode: "showcase",
    workImages: [
      "/images/big-toyz-4k.jpg",
      "/images/big-toyz-showroom-4k.jpg",
    ],
    workHighlights: [
      "Custom pre-owned luxury vehicle catalog & lead funnel",
      "High-intent buyer targeting across Metro & Tier-1 corridors",
      "Instant showroom visit scheduling integration",
    ],
    featured: true,
    status: "published",
    order: 2,
  },
  {
    id: "pf-pattanam-vaithiyar",
    title: "Pattanam Vaidhyar Herbal Heritage",
    client: "Pattanam Vaidhyar Salai",
    category: "E-Commerce",
    description:
      "Digital storefront and storytelling platform bringing 4th-generation traditional Siddha wellness formulations to modern online shoppers.",
    tags: ["Web Design", "Brand Story", "Catalog", "SEO"],
    logoUrl: "/images/pattanam-vaithiyar-4k.jpg",
    logoAlt: "Pattanam Vaidhyar herbal store",
    demoUrl: "/case-studies/pattanam-vaithiyar",
    demoMode: "showcase",
    workImages: [
      "/images/pattanam-vaithiyar-4k.jpg",
      "/images/pattanam-apothecary-4k.jpg",
      "/images/service2.png",
    ],
    workHighlights: [
      "Heritage Siddha product showcase & digital catalog",
      "SEO-optimized treatment & formulation pages",
      "Mobile-first ordering & consultation funnel",
    ],
    featured: true,
    status: "published",
    order: 3,
  },
  {
    id: "pf-hameed-marine",
    title: "Hameed Marine Industrial Portal",
    client: "Hameed Marine",
    category: "Web Design & Dev",
    description:
      "B2B marine engineering and manufacturing web presence engineered for global supplier credibility, capability specs, and RFQ capture.",
    tags: ["B2B Web", "Manufacturing", "UI/UX", "RFQ Funnel"],
    logoUrl: "/images/service1.png",
    logoAlt: "Hameed Marine portal",
    demoUrl: "",
    demoMode: "showcase",
    workImages: ["/images/service1.png", "/images/hameed-marine.png"],
    workHighlights: [
      "Corporate B2B web design for marine manufacturing",
      "Technical specification layout & global inquiry forms",
      "Fast static performance across international regions",
    ],
    featured: true,
    status: "published",
    order: 4,
  },
  {
    id: "pf-jclick-solutions",
    title: "JClick Solutions EdTech Accelerator",
    client: "JClick Solutions",
    category: "Business Automation",
    description:
      "Automated student lead pipeline connecting Meta lead forms with n8n workflows, instant counselor alerts, and batch enrollment tracking.",
    tags: ["n8n Automation", "Meta Ads", "EdTech", "CRM Sync"],
    logoUrl: "/images/service4.png",
    logoAlt: "JClick Solutions campaign",
    demoUrl: "",
    demoMode: "showcase",
    workImages: ["/images/service4.png"],
    workHighlights: [
      "End-to-end n8n automation for instant student lead routing",
      "Performance ad creatives lowering cost-per-enrollment",
      "Automated CRM sync & counselor follow-up triggers",
    ],
    featured: false,
    status: "published",
    order: 5,
  },
  {
    id: "pf-abdul-khadir-hospital",
    title: "Abdul Khadir Hospital Patient Growth",
    client: "Abdul Khadir Hospital",
    category: "SEO & Content",
    description:
      "Local search dominance, specialist doctor visibility campaigns, and seamless appointment booking experience for regional healthcare.",
    tags: ["Local SEO", "Healthcare", "Google Ads", "Booking UX"],
    logoUrl: "/images/abdul-khadir-hospital-4k.jpg",
    logoAlt: "Abdul Khadir Hospital facility",
    demoUrl: "/case-studies/abdul-khadir-hospital",
    demoMode: "showcase",
    workImages: [
      "/images/abdul-khadir-hospital-4k.jpg",
      "/images/abdul-khadir-doctor-4k.jpg",
    ],
    workHighlights: [
      "Google Business & local SEO ranking across key departments",
      "Doctor profile trust builders & appointment flow",
      "Search campaigns targeting high-intent patient queries",
    ],
    featured: false,
    status: "published",
    order: 6,
  },
  {
    id: "pf-jpr-traders",
    title: "JPR Traders Wholesale Hub",
    client: "JPR Traders",
    category: "SaaS & Platforms",
    description:
      "Structured B2B product catalog and dealer inquiry workflow streamlining wholesale furnishing orders and regional distributor discovery.",
    tags: ["B2B Portal", "Catalog UX", "Lead Capture", "Growth"],
    logoUrl: "/images/jpr-traders-4k.jpg",
    logoAlt: "JPR Traders showroom",
    demoUrl: "/case-studies/jpr-traders",
    demoMode: "showcase",
    workImages: [
      "/images/jpr-traders-4k.jpg",
      "/images/jpr-traders-warehouse-4k.jpg",
    ],
    workHighlights: [
      "Wholesale inventory showcase for regional dealers",
      "Structured quote-request intake reducing manual calls",
      "Search-indexed SKU & category architecture",
    ],
    featured: false,
    status: "published",
    order: 7,
  },
  {
    id: "pf-rojes-comfortworks",
    title: "Rojes Comfortworks D2C Brand",
    client: "Rojes Comfortworks",
    category: "Brand & Creative",
    description:
      "High-clarity product creative system, sleep campaign visuals, and conversion-focused D2C product pages built to lift ROAS.",
    tags: ["D2C Creative", "Performance", "Brand Kit", "ROAS"],
    logoUrl: "/images/rojes-comfortworks-4k.jpg",
    logoAlt: "Rojes Comfortworks collection",
    demoUrl: "/case-studies/rojes-comfortworks",
    demoMode: "showcase",
    workImages: [
      "/images/rojes-comfortworks-4k.jpg",
      "/images/rojes-bedroom-4k.jpg",
    ],
    workHighlights: [
      "High-converting mattress & sleep brand visual identity",
      "Conversion-focused product creative testing matrix",
      "D2C landing funnel engineered for repeat orders",
    ],
    featured: false,
    status: "published",
    order: 8,
  },
];

const portfolioRef = collection(db, "portfolio");

function normalizeStringList(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof raw === "string") {
    return raw
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function normalizeHighlights(raw: unknown): string[] {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof raw === "string") {
    return raw
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function mapDocToPortfolioItem(id: string, data: any): PortfolioItem {
  const workImages = normalizeStringList(data.workImages);
  const inferredMode: PortfolioDemoMode =
    data.demoMode === "website" || data.demoMode === "showcase"
      ? data.demoMode
      : workImages.length > 0
        ? "showcase"
        : "website";

  return {
    id,
    title: data.title || "",
    client: data.client || "",
    category: data.category || "Web Design & Dev",
    description: data.description || "",
    tags: normalizeStringList(data.tags),
    logoUrl: data.logoUrl || "",
    logoAlt: data.logoAlt || "",
    demoUrl: data.demoUrl || "",
    demoMode: inferredMode,
    workImages,
    workHighlights: normalizeHighlights(data.workHighlights),
    featured: Boolean(data.featured),
    status: data.status === "draft" ? "draft" : "published",
    order: typeof data.order === "number" ? data.order : Number(data.order) || 99,
    createdAt: data.createdAt || null,
    updatedAt: data.updatedAt || null,
  };
}

export async function getAllPortfolioItems(): Promise<PortfolioItem[]> {
  try {
    const snap = await getDocs(portfolioRef);
    if (snap.empty) {
      return INITIAL_PORTFOLIO_ITEMS;
    }

    const items: PortfolioItem[] = snap.docs.map((docSnap) =>
      mapDocToPortfolioItem(docSnap.id, docSnap.data())
    );

    return items.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  } catch (err) {
    console.warn("Notice fetching all portfolio items (falling back):", err);
    return INITIAL_PORTFOLIO_ITEMS;
  }
}

export async function getPublishedPortfolioItems(): Promise<PortfolioItem[]> {
  try {
    const items = await getAllPortfolioItems();
    return items.filter((item) => item.status === "published");
  } catch (err) {
    console.warn("Notice fetching published portfolio items:", err);
    return INITIAL_PORTFOLIO_ITEMS;
  }
}

export async function getPortfolioItemById(
  id: string
): Promise<PortfolioItem | null> {
  try {
    const docSnap = await getDoc(doc(db, "portfolio", id));
    if (docSnap.exists()) {
      return mapDocToPortfolioItem(docSnap.id, docSnap.data());
    }
    return INITIAL_PORTFOLIO_ITEMS.find((item) => item.id === id) || null;
  } catch (err) {
    console.warn(`Notice fetching portfolio item ${id}:`, err);
    return INITIAL_PORTFOLIO_ITEMS.find((item) => item.id === id) || null;
  }
}

export async function createPortfolioItem(data: Partial<PortfolioItem>) {
  return await addDoc(portfolioRef, {
    ...data,
    tags: normalizeStringList(data.tags),
    workImages: normalizeStringList(data.workImages),
    workHighlights: normalizeHighlights(data.workHighlights),
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
}

export async function updatePortfolioItem(
  id: string,
  data: Partial<PortfolioItem>
) {
  const docRef = doc(db, "portfolio", id);
  return await setDoc(
    docRef,
    {
      ...data,
      ...(data.tags !== undefined
        ? { tags: normalizeStringList(data.tags) }
        : {}),
      ...(data.workImages !== undefined
        ? { workImages: normalizeStringList(data.workImages) }
        : {}),
      ...(data.workHighlights !== undefined
        ? { workHighlights: normalizeHighlights(data.workHighlights) }
        : {}),
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
}

export async function deletePortfolioItem(id: string) {
  return await deleteDoc(doc(db, "portfolio", id));
}

export async function seedInitialPortfolioItems() {
  for (const item of INITIAL_PORTFOLIO_ITEMS) {
    await setDoc(
      doc(db, "portfolio", item.id),
      {
        title: item.title,
        client: item.client || "",
        category: item.category,
        description: item.description,
        tags: item.tags,
        logoUrl: item.logoUrl,
        logoAlt: item.logoAlt || "",
        demoUrl: item.demoUrl,
        demoMode: item.demoMode,
        workImages: item.workImages,
        workHighlights: item.workHighlights,
        featured: item.featured,
        status: item.status,
        order: item.order,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  }
}
