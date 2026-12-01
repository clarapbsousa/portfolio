"use client";

import { useTranslations } from "next-intl";
import { ElasticGallery, type ElasticGalleryItem } from "@/components/ui/elastic-gallery";

// Placeholder photos from Unsplash; swap for project screenshots when available.
const unsplash = (id: string) =>
    `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1400&q=80`;

export default function ProjectsSection() {
    const t = useTranslations("Projects");

    const projects: ElasticGalleryItem[] = [
        {
            id: "populi",
            title: "Populi",
            description: t("populiDesc"),
            tags: ["TypeScript", "Next.js", "React", "Python"],
            links: [
                { label: t("website"), href: "https://populi.henriquesf.me/" },
                { label: t("source"), href: "https://github.com/Populi-Org/populi" },
            ],
            image: { src: unsplash("photo-1529107386315-e1a2ed48a620") },
        },
        {
            id: "cherrypick",
            title: "CherryPick",
            description: t("cherryPickDesc"),
            tags: ["TypeScript", "React", "Node.js", "Appwrite"],
            links: [
                { label: t("source"), href: "https://github.com/HenriqueSFernandes/CherryPick" },
            ],
            image: { src: unsplash("photo-1489599849927-2ee91cede3ba") },
        },
        {
            id: "2auction",
            title: "2Auction",
            description: t("twoAuctionDesc"),
            tags: ["PHP", "Laravel", "Blade", "PostgreSQL"],
            links: [
                { label: t("source"), href: "https://github.com/clarapbsousa/2Auction" },
            ],
            image: { src: unsplash("photo-1460925895917-afdab827c52f") },
        },
    ];

    return (
        <section id="projects">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">
                        {t("title")}
                    </h2>
                    <a href="https://github.com/clarapbsousa" className="section-link">
                        {t("viewAll")}
                    </a>
                </div>

                <ElasticGallery items={projects} defaultActiveId="populi" ariaLabel={t("title")} />
            </div>
        </section>
    );
}
