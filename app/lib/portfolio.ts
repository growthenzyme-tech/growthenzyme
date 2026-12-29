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
    demoUrl: "/#contact",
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
    demoUrl: "/#contact",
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
    featured: false,
    status: "published",
    order: 8,
  },
];

const portfolioRef = collection(db, "portfolio");

function normalizeTags(raw: unknown): string[] {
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

function mapDocToPortfolioItem(id: string, data: any): PortfolioItem {
  return {
    id,
    title: data.title || "",
    client: data.client || "",
    category: data.category || "Web Design & Dev",
    description: data.description || "",
    tags: normalizeTags(data.tags),
    logoUrl: data.logoUrl || "",
    logoAlt: data.logoAlt || "",
    demoUrl: data.demoUrl || "",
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
    tags: normalizeTags(data.tags),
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
      ...(data.tags !== undefined ? { tags: normalizeTags(data.tags) } : {}),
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
        featured: item.featured,
        status: item.status,
        order: item.order,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );
  }
}
