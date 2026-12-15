"use client";

import { useTranslations } from "next-intl";

const emailAddress = "clara.barros.sousa@gmail.com";
const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${emailAddress}`;
const linkedinUrl = "https://linkedin.com/in/clarapbsousa";

export default function HeroSection() {
    const t = useTranslations("Hero");

    const specRows = [
        { label: t("spec.currentlyLabel"), value: t("spec.currentlyValue") },
        { label: t("spec.studyingLabel"), value: t("spec.studyingValue") },
        { label: t("spec.buildingLabel"), value: t("spec.buildingValue") },
    ];

    return (
        <section id="about" className="hero">
            <div className="hero-container">
                <p className="hero-kicker">{t("kicker")}</p>

                <div className="hero-stage">
                    {/* The spec card comes first in the DOM so the real <h1> is read before anything else. */}
                    <article className="spec-card">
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
                            {t("sendEmail")}
                        </a>
                        <a
                            href="/CV_ClaraSousa.pdf"
                            className="text-link"
                            download="CV_ClaraSousa.pdf"
                            aria-label="Download Clara Sousa CV"
                        >
                            {t("myResume")}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
