"use client";

import { useState, useEffect } from "react";
import { Locale } from "@/types";
import Header from "@/components/layout/Header";
import { locales, defaultLocale } from "@/i18n/config";
import { setLocaleStorage } from "@/components/providers/I18nProvider";

type HomeShellProps = {
	children: React.ReactNode;
};

const STORAGE_KEY = "portfolio-locale";

function getStoredLocale(): Locale {
	if (typeof window === "undefined") return defaultLocale;
	const stored = localStorage.getItem(STORAGE_KEY) as Locale | null;
	if (stored && locales.includes(stored)) return stored;
	return defaultLocale;
}

export default function HomeShell({ children }: HomeShellProps) {
	const [locale, setLocaleState] = useState<Locale>(defaultLocale);

	useEffect(() => {
		setLocaleState(getStoredLocale());
	}, []);

	const handleChangeLocale = (newLocale: Locale) => {
		setLocaleStorage(newLocale);
		setLocaleState(newLocale);
		window.location.reload();
	};

	return (
		<div className="portfolio-page">
			<Header name="Clara Sousa" locale={locale} onChangeLocale={handleChangeLocale} />
			<main className="main-content">{children}</main>
		</div>
	);
}
