export interface PersonalInfo {
	name: string;
	title: string;
	handle: string;
	tagline: string;
	bio: string;
	location: string;
	email: string;
	profileImage: string;
	logo: string;
}

export interface SocialLink {
	id: string;
	label: string;
	url: string;
}

export interface NavigationItem {
	label: string;
	sectionId: string;
}

export interface HeroCta {
	label: string;
	targetSectionId: string;
}

export interface HeroContent {
	primaryCta: HeroCta;
	secondaryCta: HeroCta;
	socialLinkIds: string[];
}

export interface AboutStat {
	value: string;
	label: string;
	isText?: boolean;
}

export interface AboutContent {
	heading: string;
	stats: AboutStat[];
}

export interface SkillItem {
	name: string;
	icon: string;
	iconColor: string;
}

export interface SkillCategory {
	category: string;
	skills: SkillItem[];
}

export interface SkillsContent {
	heading: string;
	categories: SkillCategory[];
}

export interface ProjectFeature {
	name: string;
	about: string;
	icon: string;
}

export interface ProjectItem {
	name: string;
	about: string;
	features: ProjectFeature[];
	tags: string[];
	code: string;
	live_demo?: string;
}

export interface ProjectsContent {
	heading: string;
	items: ProjectItem[];
}

export interface EducationItem {
	standard: string;
	institute: string;
	result: string;
	from: string;
	to: string;
}

export interface ResumeContent {
	navLabel: string;
	url: string;
	navUrl: string;
	heading: string;
	headingAccent: string;
	description: string;
	buttonLabel: string;
}

export interface ContactContent {
	heading: string;
	headingAccent: string;
	description: string;
	socialLinkIds: string[];
	ctaLabel: string;
}

export interface FooterContent {
	year: number;
	rightsText: string;
	socialLinkIds: string[];
}

export interface PortfolioData {
	personalInfo: PersonalInfo;
	socialLinks: SocialLink[];
	navigation: NavigationItem[];
	hero: HeroContent;
	about: AboutContent;
	skills: SkillsContent;
	projects: ProjectsContent;
	education: EducationItem[];
	resume: ResumeContent;
	contact: ContactContent;
	footer: FooterContent;
}
