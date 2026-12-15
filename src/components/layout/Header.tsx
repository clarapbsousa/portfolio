"use client";

import LanguageSwitcher from "./LanguageSwitcher";
import { Locale } from "@/i18n/config";

type HeaderProps = {
	name: string;
	locale: Locale;
	onChangeLocale: (locale: Locale) => void;
};

/**
 * A slim top line: name on the left, language switcher on the right.
 * It scrolls away with the page; the page is short enough not to need section links.
 */
export default function Header({ name, locale, onChangeLocale }: HeaderProps) {
	return (
		<header className="site-header">
			<div className="site-header__inner">
				<span className="site-header__name">{name}</span>
				<LanguageSwitcher currentLocale={locale} onChangeLocale={onChangeLocale} />
			</div>
		</header>
	);
}
