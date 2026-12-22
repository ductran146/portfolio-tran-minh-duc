import { localePath, t, type Locale } from "./ui";

export interface NavItem {
	href: string;
	label: string;
	/** Icon cho thanh menu đáy trên mobile; menu ngang trong header chỉ hiện chữ. */
	icon: "home" | "briefcase" | "user" | "mail";
	home?: boolean;
}

/** Mục menu dùng chung cho header và thanh menu đáy. */
export function getNavItems(locale: Locale): NavItem[] {
	return [
		{ href: localePath(locale, "/"), label: t(locale, "nav.home"), home: true, icon: "home" },
		{ href: localePath(locale, "/du-an"), label: t(locale, "nav.projects"), icon: "briefcase" },
		{ href: localePath(locale, "/kinh-nghiem"), label: t(locale, "nav.experience"), icon: "user" },
		{ href: localePath(locale, "/lien-he"), label: t(locale, "nav.contact"), icon: "mail" },
	];
}
