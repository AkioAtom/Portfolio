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
	resume?: string;
	shortName: string;
	brandImage: string;
	availability: string;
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
	label: string;
	value: number;
	suffix?: string;
	description: string;
}

export interface LearningItem {
	name: string;
	note?: string;
}

export interface WhoIAmContent {
	eyebrow: string;
	title: string;
	description: string;
	badge: string;
	codeLabel: string;
	paragraphs: string[];
	highlights: string[];
	githubUsername: string;
	github: {
		title: string;
		description: string;
		footer: string;
	};
	stats: AboutStat[];
	currentlyLearning: {
		title: string;
		description: string;
		items: LearningItem[];
	};
}

export interface JourneyMilestone {
	id: string;
	period: string;
	title: string;
	institution: string;
	grade: string;
	status: "completed" | "current" | "upcoming";
}

export interface JourneyContent {
	eyebrow: string;
	title: string;
	description: string;
	statusLabels: {
		current: string;
		upcoming: string;
	};
	milestones: JourneyMilestone[];
}

export interface HobbyItem {
	title: string;
	description: string;
	image?: string;
}

export interface BeyondCodeContent {
	eyebrow: string;
	title: string;
	description: string;
	philosophy: {
		label: string;
		text: string;
		author: string;
	};
	hobbies: {
		title: string;
		description: string;
		items: HobbyItem[];
	};
	music: {
		title: string;
		description: string;
		languages: string[];
		playlistUrl: string;
		linkLabel: string;
	};
	f1: {
		label: string;
		title: string;
		description: string;
		logoImage: string;
		fanLine: string;
		catchphrase: string;
	};
	onePiece: {
		label: string;
		title: string;
		quote: string;
		image: string;
	};
	linux: {
		title: string;
		eyebrow: string;
		description: string;
		archLogo: string;
		tagline: string;
		subline: string;
		currentSetupLabel: string;
		dotfilesUrl: string;
		dotfilesLabel: string;
	};
}

export interface AboutContent {
	sectionLabel: string;
	heading: string;
	headingAccent: string;
	description: string;
	subsectionLabels: string[];
	whoIAm: WhoIAmContent;
	journey: JourneyContent;
	beyondCode: BeyondCodeContent;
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
	eyebrow: string;
	description: string;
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

export interface ArchiveProject {
	name: string;
	link: string;
}

export interface ProjectsContent {
	heading: string;
	eyebrow: string;
	description: string;
	items: ProjectItem[];
	actions: {
		codeLabel: string;
		liveDemoLabel: string;
	};
	archive: {
		label: string;
		items: ArchiveProject[];
	};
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
	availability: string;
	headingLine1: string;
	headingLine2: string;
	emailLabel: string;
	resumeLabel: string;
	profileImage: string;
	brandName: string;
	brandDescription: string;
	sectionsLabel: string;
	socialsLabel: string;
	emailLinkLabel: string;
	particleText: string;
	copyrightText: string;
	legalLinks: { label: string; url: string }[];
	socialLinkIds: string[];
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
