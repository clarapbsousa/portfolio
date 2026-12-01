"use client";

import { useLocale, useTranslations } from "next-intl";
import { ElasticTimeline, type ElasticTimelineItem } from "@/components/ui/elastic-timeline";

type Job = {
    id: "map" | "armis" | "pifusion";
    company: string;
    start: string; // YYYY-MM
    end: string | null; // null = ongoing
    image: string;
    logo: NonNullable<ElasticTimelineItem["logo"]>;
};

// Newest first. Logos come from each company's own website; backgrounds from
// their sites (MAP, PiFusion) or Unsplash (Armis).
const jobs: Job[] = [
    {
        id: "map",
        company: "MAP",
        start: "2026-08",
        end: null,
        image: "/experience/map-bg.jpg",
        logo: { src: "/experience/map.png", tile: "light" },
    },
    {
        id: "armis",
        company: "Armis Group",
        start: "2025-02",
        end: "2026-08",
        image: "/experience/armis-bg.jpg",
        logo: { src: "/experience/armis.png", tile: "dark" },
    },
    {
        id: "pifusion",
        company: "PiFusion",
        start: "2024-06",
        end: "2025-01",
        image: "/experience/pifusion-bg.jpg",
        logo: { src: "/experience/pifusion.png", tile: "none" },
    },
];

export default function ExperienceSection() {
    const t = useTranslations("Experience");
    const locale = useLocale();
    // Month and year formatted separately: pt-PT's combined short format is "08/2026".
    const shortMonth = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
    const formatMonth = (ym: string) => `${shortMonth.format(new Date(`${ym}-01T00:00:00Z`))} ${ym.slice(0, 4)}`;

    const items: ElasticTimelineItem[] = jobs.map((job) => ({
        id: job.id,
        title: job.company,
        subtitle: t(`${job.id}.role`),
        meta: `${formatMonth(job.start)} – ${job.end ? formatMonth(job.end) : t("present")}`,
        teaser: t(`${job.id}.teaser`),
        description: t(`${job.id}.description`),
        image: { src: job.image },
        logo: job.logo,
    }));

    return (
        <section id="experience">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">{t("title")}</h2>
                </div>

                <ElasticTimeline items={items} defaultActiveId="map" ariaLabel={t("title")} />
            </div>
        </section>
    );
}
