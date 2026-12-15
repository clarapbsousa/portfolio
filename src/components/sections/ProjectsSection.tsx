"use client";

import { Fragment } from "react";
import { useTranslations } from "next-intl";

type Project = {
    id: string;
    title: string;
    description: string;
    /** Omitted when unknown: the card then shows only its links row. */
    stack?: string[];
    links: { label: string; href: string }[];
    size: "large" | "side" | "small";
};

export default function ProjectsSection() {
    const t = useTranslations("Projects");

    const projects: Project[] = [
        {
            id: "populi",
            title: "Populi",
            description: t("populiDesc"),
            stack: ["TypeScript", "Next.js", "React", "Python"],
            links: [
                { label: t("website"), href: "https://populi.henriquesf.me/" },
                { label: t("source"), href: "https://github.com/Populi-Org/populi" },
            ],
            size: "large",
        },
        {
            id: "asg",
            title: "António Sousa Gonçalves",
            description: t("asgDesc"),
            links: [{ label: t("website"), href: "https://antoniosousagoncalves.com" }],
            size: "side",
        },
        {
            id: "cherrypick",
            title: "CherryPick",
            description: t("cherryPickDesc"),
            stack: ["TypeScript", "React", "Node.js", "Appwrite"],
            links: [{ label: t("source"), href: "https://github.com/HenriqueSFernandes/CherryPick" }],
            size: "small",
        },
        {
            id: "2auction",
            title: "2Auction",
            description: t("twoAuctionDesc"),
            stack: ["PHP", "Laravel", "Blade", "PostgreSQL"],
            links: [{ label: t("source"), href: "https://github.com/clarapbsousa/2Auction" }],
            size: "small",
        },
    ];

    return (
        <section id="projects">
            <div className="container container--wide">
                <div className="section-header">
                    <h2 className="section-title">{t("title")}</h2>
                    <a href="https://github.com/clarapbsousa" className="text-link">
                        {t("viewAll")}
                    </a>
                </div>

                <div className="projects">
                    {projects.map((project) => (
                        // Same "spec sheet" language as the hero card.
                        <article className={`project project--${project.size}`} key={project.id}>
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-desc">{project.description}</p>
                            <dl className="spec-rows project-specs">
                                {project.stack && (
                                    <div className="spec-row">
                                        <dt>{t("stackLabel")}</dt>
                                        <dd>{project.stack.join(" · ")}</dd>
                                    </div>
                                )}
                                <div className="spec-row">
                                    <dt>{t("linksLabel")}</dt>
                                    <dd className="project-links">
                                        {project.links.map((link, i) => (
                                            <Fragment key={link.href}>
                                                {i > 0 && <span aria-hidden="true"> · </span>}
                                                <a href={link.href} target="_blank" rel="noopener noreferrer">
                                                    {link.label}
                                                </a>
                                            </Fragment>
                                        ))}
                                    </dd>
                                </div>
                            </dl>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
