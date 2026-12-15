"use client";

import { useTranslations } from "next-intl";

const emailAddress = "clara.barros.sousa@gmail.com";

/**
 * Contact and copyright in one footer. Keeps id="contact" so the header's
 * Contact link scrolls here and highlights.
 */
export default function ContactFooter() {
    const t = useTranslations();

    return (
        <footer id="contact" className="site-footer">
            <div className="container container--wide">
                <h2 className="footer-title">{t("Contact.title")}</h2>
                <a href={`mailto:${emailAddress}`} className="footer-email">
                    {emailAddress}
                </a>
                <div className="footer-bottom">
                    <div className="footer-links">
                        <a href="https://linkedin.com/in/clarapbsousa" className="text-link" target="_blank" rel="noopener noreferrer">
                            {t("Contact.linkedin")}
                        </a>
                        <a href="https://github.com/clarapbsousa" className="text-link" target="_blank" rel="noopener noreferrer">
                            {t("Contact.github")}
                        </a>
                        <a
                            href="/CV_ClaraSousa.pdf"
                            className="text-link"
                            download="CV_ClaraSousa.pdf"
                            aria-label="Download Clara Sousa CV"
                        >
                            {t("Hero.resume")}
                        </a>
                    </div>
                    <p className="footer-copyright">{t("Footer.copyright")}</p>
                </div>
            </div>
        </footer>
    );
}
