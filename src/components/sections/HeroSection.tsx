"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";

const emailAddress = "clara.barros.sousa@gmail.com";
const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}`;
const linkedinUrl = "https://linkedin.com/in/clarapbsousa";

/** Maximum card tilt, in degrees, when the cursor is at the edge of the hero. */
const MAX_TILT = 9;

/**
 * Tilts the spec card in 3D towards the cursor while it moves over the hero.
 * Mouse/trackpad only, and off when the visitor prefers reduced motion.
 * Writes CSS variables, so there are no React re-renders while moving.
 */
function useCardTilt() {
    const stageRef = useRef<HTMLDivElement>(null);
    const cardRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const stage = stageRef.current;
        const card = cardRef.current;
        if (!stage || !card) return;
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        let frame = 0;
        const onMove = (event: PointerEvent) => {
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const box = stage.getBoundingClientRect();
                const cardBox = card.getBoundingClientRect();
                // -1..1 from the card's centre to the edges of the hero.
                const x = (event.clientX - (cardBox.left + cardBox.width / 2)) / (box.width / 2);
                const y = (event.clientY - (cardBox.top + cardBox.height / 2)) / (box.height / 2);
                const clamp = (n: number) => Math.max(-1, Math.min(1, n));
                card.style.setProperty("--tilt-x", `${(-clamp(y) * MAX_TILT).toFixed(2)}deg`);
                card.style.setProperty("--tilt-y", `${(clamp(x) * MAX_TILT).toFixed(2)}deg`);
                card.style.setProperty("--glare-x", `${((clamp(x) + 1) * 50).toFixed(1)}%`);
                card.style.setProperty("--glare-y", `${((clamp(y) + 1) * 50).toFixed(1)}%`);
                card.classList.add("is-tilting");
            });
        };
        const onLeave = () => {
            cancelAnimationFrame(frame);
            card.style.setProperty("--tilt-x", "0deg");
            card.style.setProperty("--tilt-y", "0deg");
            card.classList.remove("is-tilting");
        };

        stage.addEventListener("pointermove", onMove);
        stage.addEventListener("pointerleave", onLeave);
        return () => {
            cancelAnimationFrame(frame);
            stage.removeEventListener("pointermove", onMove);
            stage.removeEventListener("pointerleave", onLeave);
        };
    }, []);

    return { stageRef, cardRef };
}

export default function HeroSection() {
    const t = useTranslations("Hero");
    const { stageRef, cardRef } = useCardTilt();

    const specRows = [
        { label: t("spec.currentlyLabel"), value: t("spec.currentlyValue") },
        { label: t("spec.studyingLabel"), value: t("spec.studyingValue") },
        { label: t("spec.buildingLabel"), value: t("spec.buildingValue") },
        { label: t("spec.enjoysLabel"), value: t("spec.enjoysValue") },
    ];

    return (
        <section id="about" className="hero">
            <div className="hero-container">
                <p className="hero-kicker">{t("kicker")}</p>

                <div className="hero-stage" ref={stageRef}>
                    {/* The spec card comes first in the DOM so the real <h1> is read before anything else. */}
                    <article className="spec-card" ref={cardRef}>
                        <h1 className="spec-name">Clara Sousa</h1>
                        <p className="spec-roles">{t("spec.roles")}</p>
                        <dl className="spec-rows">
                            {specRows.map((row) => (
                                <div className="spec-row" key={row.label}>
                                    <dt>{row.label}</dt>
                                    <dd>{row.value}</dd>
                                </div>
                            ))}
                            <div className="spec-row spec-row--accent">
                                <dt>55.6761 — 12.5683</dt>
                                <dd>{t("spec.city")}</dd>
                            </div>
                        </dl>
                    </article>

                    {/* Decorative: the name is already announced by the <h1> above. */}
                    <div className="hero-wordmark" aria-hidden="true">
                        SOUSA
                    </div>
                </div>

                <div className="hero-copy">
                    <p className="hero-quote">{t("title")}</p>
                    <p className="hero-bio">{t("subtitle")}</p>
                    <div className="hero-links">
                        <a href={linkedinUrl} className="text-link" target="_blank" rel="noopener noreferrer">
                            {t("linkedin")}
                        </a>
                        <a href={gmailComposeUrl} className="text-link" target="_blank" rel="noopener noreferrer">
                            {t("email")}
                        </a>
                        <a
                            href="/CV_ClaraSousa.pdf"
                            className="text-link"
                            download="CV_ClaraSousa.pdf"
                            aria-label="Download Clara Sousa CV"
                        >
                            {t("resume")}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
