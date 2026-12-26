import Image from "next/image";

const portfolioProjects = [
    {
        src: "/images/service4.png",
        alt: "JClick Solutions campaign",
        objectPosition: "center",
        name: "JClick Solutions",
        categories: ["Performance Marketing", "Meta Ads", "EdTech"],
    },
    {
        src: "/images/service3.png",
        alt: "Dream Decor Interior campaign",
        objectPosition: "center",
        name: "Dream Decor Interior",
        categories: ["Performance Marketing", "Meta Ads", "SMM"],
    },
    {
        src: "/images/service2.png",
        alt: "Pattanam Vaidhyar Vaidhyasalai project",
        objectPosition: "center",
        name: "Pattanam Vaidhyar Vaidhyasalai",
        categories: ["Web Design", "Landing Page"],
    },
    {
        src: "/images/service1.png",
        alt: "Hameed Marine project",
        objectPosition: "center",
        name: "Hameed Marine",
        categories: ["Web Design", "Manufacturing", "Business", "In Progress"],
    },
];

export default function Work() {
    return (
        <section
            id="work"
            className="wk relative w-full overflow-hidden bg-surface-neutral px-5 py-16 text-text sm:px-10 sm:py-20 lg:px-16 lg:py-24"
        >
<style>{`
    @font-face {
        font-family: 'Proxima Nova';
        src: url('/fonts/ProximaNova-Regular.ttf') format('truetype');
        font-weight: 400;
        font-style: normal;
        font-display: swap;
    }

    @font-face {
        font-family: 'Proxima Nova';
        src: url('/fonts/Proxima-Nova-Medium.otf') format('opentype');
        font-weight: 500;
        font-style: normal;
        font-display: swap;
    }

    @font-face {
        font-family: 'Proxima Nova';
        src: url('/fonts/ProximaNova-Semibold.ttf') format('truetype');
        font-weight: 600;
        font-style: normal;
        font-display: swap;
    }

    @font-face {
        font-family: 'Proxima Nova';
        src: url('/fonts/ProximaNova-Bold.ttf') format('truetype');
        font-weight: 700;
        font-style: normal;
        font-display: swap;
    }

    @font-face {
        font-family: 'Proxima Nova';
        src: url('/fonts/ProximaNova-Extrabld.ttf') format('truetype');
        font-weight: 800;
        font-style: normal;
        font-display: swap;
    }

   .wk,
.wk * {
    font-family: 'Proxima Nova', sans-serif;
}

.wk h2 {
    font-family: 'Proxima Nova', sans-serif !important;
    font-weight: 800;
}
`}</style>
            <div className="mx-auto max-w-[1536px]">
                <header className="mb-8 sm:mb-10">
              <h2 className="text-[36px] font-extrabold leading-[1.08] tracking-[-0.03em] text-brand-blue md:text-[48px]">
    Work we&apos;re proud of.
</h2>
                    {/* <p className="mt-2 max-w-[540px] text-[16px] font-normal leading-[1.5] tracking-[-0.01em] text-[#222222]/80">
                        A curated selection of projects across performance, design and web.
                    </p> */}
                </header>

                <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:gap-x-7 lg:gap-y-12">
                    {portfolioProjects.map((project) => (
                        <article key={project.src} className="min-w-0">
                            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[20px] border border-border bg-surface-cyan-light">
                                <Image
                                    src={project.src}
                                    alt={project.alt}
                                    fill
                                    unoptimized
                                    sizes="(max-width: 640px) 100vw, 50vw"
                                    className="object-cover"
                                    style={{ objectPosition: project.objectPosition }}
                                />
                            </div>

                            <div className="mt-8 flex flex-wrap items-center gap-2">
                                {project.categories.map((category) => {
                                    const isInProgress = category === "In Progress";

                                    return (
                                        <span
                                            key={category}
                                            className={`inline-flex items-center gap-1.5 rounded-[6px] px-4 py-1.5 text-[14px] font-medium leading-none tracking-[0.01em] ${
                                                isInProgress
                                                    ? "bg-brand-lime text-text"
                                                    : "bg-surface-cyan-light text-brand-indigo"
                                            } transition-colors duration-200 hover:bg-brand-indigo hover:text-on-blue`}
                                        >
                                            {isInProgress && (
                                                <span className="h-1.5 w-1.5 rounded-full bg-text" />
                                            )}
                                            {category}
                                        </span>
                                    );
                                })}

                            <h3 className="font-proxima ml-1 text-[22px] font-semibold leading-[1.28] tracking-[-0.02em] text-text md:text-[24px]">
    {project.name}
</h3>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
