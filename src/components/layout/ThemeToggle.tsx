"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useTranslations } from "next-intl";

type Theme = "light" | "dark";

// Keep in sync with the inline script in src/app/layout.tsx.
const STORAGE_KEY = "portfolio-theme";
const darkQuery = "(prefers-color-scheme: dark)";

// The theme lives on <html data-theme>; watch that attribute so the button always matches it.
function subscribe(onChange: () => void) {
	const observer = new MutationObserver(onChange);
	observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
	return () => observer.disconnect();
}

function getTheme(): Theme {
	return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getSavedTheme(): Theme | null {
	try {
		const saved = localStorage.getItem(STORAGE_KEY);
		return saved === "light" || saved === "dark" ? saved : null;
	} catch {
		return null;
	}
}

export default function ThemeToggle() {
	const t = useTranslations("Theme");
	const theme = useSyncExternalStore(subscribe, getTheme, () => "light" as Theme);

	// Until the visitor picks a theme, follow changes to the device setting.
	useEffect(() => {
		const media = window.matchMedia(darkQuery);
		const onSystemChange = () => {
			if (!getSavedTheme()) {
				document.documentElement.dataset.theme = media.matches ? "dark" : "light";
			}
		};
		media.addEventListener("change", onSystemChange);
		return () => media.removeEventListener("change", onSystemChange);
	}, []);

	const toggle = () => {
		const next: Theme = theme === "dark" ? "light" : "dark";
		document.documentElement.dataset.theme = next;
		try {
			localStorage.setItem(STORAGE_KEY, next);
		} catch {
			// Storage blocked: the switch still works for this visit.
		}
	};

	const isDark = theme === "dark";

	return (
		<button
			type="button"
			className="theme-toggle"
			onClick={toggle}
			aria-label={isDark ? t("toLight") : t("toDark")}
			title={isDark ? t("toLight") : t("toDark")}
		>
			{isDark ? (
				// Sun: switches back to light
				<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
					<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
					<path
						d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"
						stroke="currentColor"
						strokeWidth="1.6"
						strokeLinecap="round"
					/>
				</svg>
			) : (
				// Moon: switches to dark
				<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
					<path
						d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"
						fill="none"
						stroke="currentColor"
						strokeWidth="1.6"
						strokeLinejoin="round"
					/>
				</svg>
			)}
		</button>
	);
}
