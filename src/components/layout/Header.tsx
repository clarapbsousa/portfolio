"use client";

import Image from "next/image";
import LanguageSwitcher from "./LanguageSwitcher";
import ThemeToggle from "./ThemeToggle";
import { Locale } from "@/i18n/config";

type HeaderProps = {
	name: string;
	locale: Locale;
	onChangeLocale: (locale: Locale) => void;
};

/**
 * A slim top line: the logo (same mark as the tab icon) on the left; the theme toggle and language switcher on the right.
 * It scrolls away with the page; the page is short enough not to need section links.
 */
export default function Header({ name, locale, onChangeLocale }: HeaderProps) {
	return (
		<header className="site-header">
			<div className="site-header__inner">
				<Image className="site-header__logo" src="/logo-mark.png" alt={name} width={36} height={36} unoptimized priority />
				<div className="site-header__actions">
					<ThemeToggle />
					<LanguageSwitcher currentLocale={locale} onChangeLocale={onChangeLocale} />
				</div>
			</div>
		</header>
	);
}
