"use client";

import { useLocale, useTranslations } from "next-intl";

type Job = {
    id: "map" | "armis" | "pifusion";
    company: string;
    start: string; // YYYY-MM
    end: string | null; // null = ongoing
};

// Newest first. The grid places them: MAP top-left, Armis on the right
// spanning both rows, PiFusion under MAP (see .exp-grid in global.css).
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
            <div className="container container--wide">
                <h2 className="section-title">{t("title")}</h2>

                <div className="exp-grid">
                    {jobs.map((job) => (
                        <article className={`paper-card exp-card exp-card--${job.id}`} key={job.id}>
                            <h3 className="card-title">{job.company}</h3>
                            <p className="card-desc">{t(`${job.id}.description`)}</p>
                            <dl className="spec-rows card-specs">
                                <div className="spec-row">
                                    <dt>{t("roleLabel")}</dt>
                                    <dd>{t(`${job.id}.role`)}</dd>
                                </div>
                                <div className="spec-row">
                                    <dt>{t("periodLabel")}</dt>
                                    <dd>
                                        {formatMonth(job.start)} – {job.end ? formatMonth(job.end) : t("present")}
                                    </dd>
                                </div>
                                <div className="spec-row">
                                    <dt>{t("focusLabel")}</dt>
                                    <dd>{t(`${job.id}.focus`)}</dd>
                                </div>
                            </dl>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
