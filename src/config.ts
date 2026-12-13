import type {
	ExpressiveCodeConfig,
	LicenseConfig,
	NavBarConfig,
	ProfileConfig,
	SiteConfig,
} from "./types/config";
import { LinkPreset } from "./types/config";

export const siteConfig: SiteConfig = {
	title: "Moli",
	subtitle: "A Minimalist Editorial Astro 7 Theme",
	themeColor: {
		hue: 158, // Moli default: Jasmine Sage (0-360)
		fixed: false,
		forceDarkMode: false,
	},
	banner: {
		enable: true,
		src: "assets/images/moli-hero.jpg",
		position: "center",
		credit: {
			enable: false,
			text: "",
			url: "",
		},
	},
	toc: {
		enable: true,
		depth: 2,
	},
	favicon: [
		{
			src: "/favicon/icon.svg",
		},
	],
};

export const navBarConfig: NavBarConfig = {
	links: [
		LinkPreset.Home,
		LinkPreset.Archive,
		LinkPreset.Series,
		LinkPreset.About,
		LinkPreset.Friends,
	],
};

export const profileConfig: ProfileConfig = {
	avatar: "assets/images/moli-avatar.jpg",
	name: "Moli Editorial",
	bio: "A quiet space for essays, notes, and clean typography.",
	links: [
		{
			name: "GitHub",
			icon: "fa6-brands:github",
			url: "https://github.com",
		},
		{
			name: "X",
			icon: "fa6-brands:twitter",
			url: "https://x.com",
		},
		{
			name: "Telegram",
			icon: "fa6-brands:telegram",
			url: "https://telegram.org",
		},
	],
};

export const licenseConfig: LicenseConfig = {
	enable: true,
	name: "CC BY-NC-SA 4.0",
	url: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
};

export const expressiveCodeConfig: ExpressiveCodeConfig = {
	theme: "github-dark",
};
