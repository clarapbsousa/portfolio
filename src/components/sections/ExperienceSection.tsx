"use client";

import { useLocale, useTranslations } from "next-intl";

type Job = {
    id: "map" | "armis" | "pifusion";
    company: string;
    start: string; // YYYY-MM
    end: string | null; // null = ongoing
};

// Newest first.
const jobs: Job[] = [
    { id: "map", company: "MAP", start: "2026-08", end: null },
    { id: "armis", company: "Armis Group", start: "2025-02", end: "2026-08" },
    { id: "pifusion", company: "PiFusion", start: "2024-06", end: "2025-01" },
];

export default function ExperienceSection() {
    const t = useTranslations("Experience");
    const locale = useLocale();
    // Month and year formatted separately: pt-PT's combined short format is "08/2026".
    const shortMonth = new Intl.DateTimeFormat(locale, { month: "short", timeZone: "UTC" });
    const formatMonth = (ym: string) => `${shortMonth.format(new Date(`${ym}-01T00:00:00Z`))} ${ym.slice(0, 4)}`;

    return (
        <section id="experience">
            <div className="container container--narrow">
                <h2 className="section-title">{t("title")}</h2>

                <div className="roles">
                    {jobs.map((job, index) => (
                        // Native <details>: keyboard and screen-reader friendly, no JS needed.
                        <details className="role" key={job.id} open={index === 0}>
                            <summary className="role-summary">
                                <span className="role-company">{job.company}</span>
                                <span className="role-meta">
                                    <span>{t(`${job.id}.role`)}</span>
                                    <span className="role-sep" aria-hidden="true">·</span>
                                    <span>
                                        {formatMonth(job.start)} – {job.end ? formatMonth(job.end) : t("present")}
                                    </span>
                                </span>
                                <span className="role-teaser">{t(`${job.id}.teaser`)}</span>
                            </summary>
                            <p className="role-description">{t(`${job.id}.description`)}</p>
                        </details>
                    ))}
                </div>
            </div>
        </section>
    );
}
