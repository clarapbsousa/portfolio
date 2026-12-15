"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";

type Project = {
    id: string;
    title: string;
    description: string;
    links: { label: string; href: string }[];
    /** Path under /public. Without one, a neutral placeholder frame is shown. */
    image?: string;
    size: "large" | "side" | "small";
};

export default function ProjectsSection() {
    const t = useTranslations("Projects");

    const projects: Project[] = [
        {
            id: "populi",
            title: "Populi",
            description: t("populiDesc"),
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
            links: [{ label: t("source"), href: "https://github.com/HenriqueSFernandes/CherryPick" }],
            size: "small",
        },
        {
            id: "2auction",
            title: "2Auction",
            description: t("twoAuctionDesc"),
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
                        <figure className={`project project--${project.size}`} key={project.id}>
                            <div className="project-media">
                                {project.image ? (
                                    <Image src={project.image} alt="" fill unoptimized className="project-image" />
                                ) : (
                                    <span className="project-placeholder" aria-hidden="true">
                                        {project.title}
                                    </span>
                                )}
                            </div>
                            <figcaption className="project-caption">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-desc">{project.description}</p>
                                <div className="project-links">
                                    {project.links.map((link) => (
                                        <a
                                            key={link.href}
                                            href={link.href}
                                            className="text-link"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                        >
                                            {link.label}
                                        </a>
                                    ))}
                                </div>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}
