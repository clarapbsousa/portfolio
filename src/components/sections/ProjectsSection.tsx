"use client";

import { Fragment, useId, useRef, useState, type KeyboardEvent } from "react";
import { useTranslations } from "next-intl";

type Project = {
    id: string;
    /** Short label on the folder tab. */
    tab: string;
    title: string;
    description: string;
    /** Omitted when unknown: the folder then shows only its links row. */
    stack?: string[];
    links: { label: string; href: string }[];
};

export default function ProjectsSection() {
    const t = useTranslations("Projects");
    const baseId = useId();

    const projects: Project[] = [
        {
            id: "populi",
            tab: "Populi",
            title: "Populi",
            description: t("populiDesc"),
            stack: ["TypeScript", "Next.js", "React", "Python"],
            links: [
                { label: t("website"), href: "https://populi.henriquesf.me/" },
                { label: t("source"), href: "https://github.com/Populi-Org/populi" },
            ],
        },
        {
            id: "asg",
            tab: "António Sousa Gonçalves",
            title: "António Sousa Gonçalves",
            description: t("asgDesc"),
            stack: ["React", "Vite", "Tailwind CSS", "Cloudflare Workers", "Resend"],
            links: [{ label: t("website"), href: "https://antoniosousagoncalves.com" }],
        },
        {
            id: "portfolio",
            tab: t("portfolioTitle"),
            title: t("portfolioTitle"),
            description: t("portfolioDesc"),
            stack: ["Next.js", "React", "TypeScript", "next-intl", "Cloudflare Pages"],
            links: [
                { label: t("website"), href: "https://clarasousa.com" },
                { label: t("source"), href: "https://github.com/clarapbsousa/portfolio" },
            ],
        },
        {
            id: "cherrypick",
            tab: "CherryPick",
            title: "CherryPick",
            description: t("cherryPickDesc"),
            stack: ["TypeScript", "React", "Node.js", "Appwrite"],
            links: [{ label: t("source"), href: "https://github.com/HenriqueSFernandes/CherryPick" }],
        },
    ];

    const [activeId, setActiveId] = useState(projects[0].id);
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const tabId = (id: string) => `${baseId}-tab-${id}`;
    const panelId = (id: string) => `${baseId}-panel-${id}`;

    // The open folder sits in front (depth 0); the rest stay behind it in their original order.
    const behind = projects.filter((p) => p.id !== activeId).map((p) => p.id);
    const depthOf = (id: string) => (id === activeId ? 0 : behind.indexOf(id) + 1);

    // ARIA tabs keyboard pattern: arrows / Home / End move between folders.
    const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
        const last = projects.length - 1;
        const next =
            event.key === "ArrowRight" ? (index === last ? 0 : index + 1)
            : event.key === "ArrowLeft" ? (index === 0 ? last : index - 1)
            : event.key === "Home" ? 0
            : event.key === "End" ? last
            : null;
        if (next === null) return;
        event.preventDefault();
        setActiveId(projects[next].id);
        tabRefs.current[next]?.focus();
    };

    return (
        <section id="projects">
            <div className="container container--wide">
                <div className="section-header">
                    <h2 className="section-title">{t("title")}</h2>
                    <a href="https://github.com/clarapbsousa" className="text-link">
                        {t("viewAll")}
                    </a>
                </div>

                {/* The tabs live inside their folders (so they move with them); aria-owns groups them. */}
                <div role="tablist" aria-label={t("title")} aria-owns={projects.map((p) => tabId(p.id)).join(" ")} />

                <div className="folders" style={{ "--count": projects.length } as React.CSSProperties}>
                    {projects.map((project, index) => {
                        const isActive = project.id === activeId;
                        return (
                            <div
                                key={project.id}
                                className={`folder${isActive ? " is-active" : ""}`}
                                style={{ "--i": index, "--depth": depthOf(project.id) } as React.CSSProperties}
                            >
                                <button
                                    ref={(el) => {
                                        tabRefs.current[index] = el;
                                    }}
                                    type="button"
                                    role="tab"
                                    id={tabId(project.id)}
                                    className="folder-tab"
                                    aria-selected={isActive}
                                    aria-controls={panelId(project.id)}
                                    tabIndex={isActive ? 0 : -1}
                                    onClick={() => setActiveId(project.id)}
                                    onKeyDown={(event) => onTabKeyDown(event, index)}
                                >
                                    {project.tab}
                                </button>

                                <div
                                    role="tabpanel"
                                    id={panelId(project.id)}
                                    aria-labelledby={tabId(project.id)}
                                    className="paper-card folder-body"
                                    inert={!isActive}
                                >
                                    <div className="folder-content">
                                        <h3 className="card-title">{project.title}</h3>
                                        <p className="card-desc">{project.description}</p>
                                    </div>
                                    <dl className="spec-rows card-specs folder-content">
                                        {project.stack && (
                                            <div className="spec-row">
                                                <dt>{t("stackLabel")}</dt>
                                                <dd>{project.stack.join(" · ")}</dd>
                                            </div>
                                        )}
                                        <div className="spec-row">
                                            <dt>{t("linksLabel")}</dt>
                                            <dd className="card-links">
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
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
