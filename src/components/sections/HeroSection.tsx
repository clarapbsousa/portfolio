"use client";

import {
    BrainCircuit,
    Boxes,
    Bot,
    Cable,
    Cloud,
    Database,
    FileSearch,
    Infinity as InfinityIcon,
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
            name: t("stack.dataDevops"),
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
            name: t("stack.aiTools"),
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
                                href={gmailComposeUrl}
                                className="btn btn-primary"
                                target="_blank"
                                rel="noopener noreferrer"
                            >{t("sendEmail")}</a>
                              <a
                                href="/CV_ClaraSousa.pdf"
                                className="btn"
                                download="CV_ClaraSousa.pdf"
                                aria-label="Download Clara Sousa CV"
                              >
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
                        <TechStack title={t("stackTitle")} categories={techStack} />
                    </div>
                </div>
            </div>
        </section>
    );
}
