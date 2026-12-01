"use client";

import {
    BrainCircuit,
    Boxes,
    Bot,
    Cable,
    Cloud,
    Database,
    FileSearch,
    FileText,
    Infinity as InfinityIcon,
    Mail,
    MessageSquareText,
    Puzzle,
    ScanText,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
    siC,
    siClaude,
    siCplusplus,
    siCursor,
    siDocker,
    siGit,
    siJavascript,
    siNextdotjs,
    siNodedotjs,
    siOpencode,
    siPostgresql,
    siPython,
    siReact,
    siTypescript,
} from "simple-icons";
import { TechStack, type TechCategory } from "@/components/ui/tech-stack";

const emailAddress = "clara.barros.sousa@gmail.com";
const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}`;
const linkedinUrl = "https://linkedin.com/in/clarapbsousa";

// Neither lucide nor simple-icons ships the LinkedIn logo, so it is inlined here.
function LinkedInIcon() {
    return (
        <svg className="btn-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
        </svg>
    );
}

export default function HeroSection() {
    const t = useTranslations("Hero");

    const techStack: TechCategory[] = [
        {
            name: t("stack.frontend"),
            items: [
                { name: "React", icon: siReact },
                { name: "Next.js", icon: siNextdotjs },
                { name: "TypeScript", icon: siTypescript },
                { name: "JavaScript", icon: siJavascript },
                { name: "WebSockets", icon: Cable },
            ],
        },
        {
            name: t("stack.backend"),
            items: [
                { name: "Python", icon: siPython },
                { name: "Node.js", icon: siNodedotjs },
                { name: "SQL", icon: Database },
                { name: "C", icon: siC },
                { name: "C++", icon: siCplusplus },
            ],
        },
        {
            name: t("stack.aiMl"),
            items: [
                { name: "LLMs", icon: BrainCircuit },
                { name: "RAG", icon: FileSearch },
                { name: "AI Agents", icon: Bot },
                { name: "Semantic Kernel", icon: Puzzle },
                { name: "OCR", icon: ScanText },
                { name: "Prompt Engineering", icon: MessageSquareText },
            ],
        },
        {
            name: "Data & DevOps",
            items: [
                { name: "PostgreSQL", icon: siPostgresql },
                { name: "Vector DBs", icon: Boxes },
                { name: "Docker", icon: siDocker },
                { name: "Git", icon: siGit },
                { name: "CI/CD", icon: InfinityIcon },
                { name: "Azure", icon: Cloud },
            ],
        },
        {
            name: "AI Dev Tools",
            items: [
                { name: "Claude Code", icon: siClaude },
                { name: "OpenCode", icon: siOpencode },
                { name: "Cursor", icon: siCursor },
            ],
        },
    ];

    return (
        <section id="about" className="hero">
            <div className="container">
                <div className="hero-grid">
                    <div>
                        <p className="hero-greeting">{t("greeting")}</p>
                        <h1>{t("title")}</h1>
                        <p className="hero-subtitle">
                            {t("subtitle")}
                        </p>
                        <div className="quick-info">
                          <div className="contact-actions">
                            <a
                                href={linkedinUrl}
                                className="btn"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <LinkedInIcon />
                                {t("linkedin")}
                            </a>
                            <a
                                href={gmailComposeUrl}
                                className="btn btn-primary"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Mail className="btn-icon" aria-hidden="true" />
                                {t("sendEmail")}
                            </a>
                            <a
                                href="/CV_ClaraSousa.pdf"
                                className="btn"
                                download="CV_ClaraSousa.pdf"
                                aria-label="Download Clara Sousa CV"
                            >
                                <FileText className="btn-icon" aria-hidden="true" />
                                {t("myResume")}
                            </a>
                          </div>
                        </div>
                    </div>

                    <div className="code-window">
                        <div className="code-header">
                            <div className="dot dot-red" />
                            <div className="dot dot-yellow" />
                            <div className="dot dot-green" />
                        </div>
                        <TechStack title="Tech Stack"categories={techStack} />
                    </div>
                </div>
            </div>
        </section>
    );
}
