import type { IconType } from "react-icons";
import {
	SiCplusplus,
	SiDocker,
	SiExpress,
	SiGit,
	SiGithub,
	SiJavascript,
	SiMongodb,
	SiMysql,
	SiNextdotjs,
	SiNodedotjs,
	SiPython,
	SiReact,
	SiTailwindcss,
	SiTypescript,
} from "react-icons/si";

export type StatItem = {
	label: string;
	value: number;
	suffix?: string;
	description: string;
};

export type LearningItem = {
	name: string;
	note?: string;
};

export type TechItem = {
	name: string;
	icon: IconType;
	color: string;
};

export type JourneyMilestone = {
	id: string;
	period: string;
	title: string;
	institution: string;
	grade: string;
	status: "completed" | "current" | "upcoming";
};

export type HobbyCard = {
	title: string;
	description: string;
	image?: string;
};

export const aboutConfig = {
	githubUsername: "AkioAtom",
	intro: {
		eyebrow: "Who I Am",
		title: "A developer driven by curiosity and craft.",
		paragraphs: [
			"I'm a technology enthusiast who enjoys turning ideas into practical, user-focused software. I like understanding how things work under the hood and using that understanding to build products that feel thoughtful and reliable.",
			"My interest in software development comes from the mix of creativity and problem-solving it demands. Whether I'm shaping an interface or designing backend logic, I enjoy the process of breaking down complex problems into clean, workable solutions.",
			"I'm constantly learning, experimenting with new tools, and refining my fundamentals. For me, growth as a developer comes from building consistently, staying curious, and exploring technologies that push me to think better.",
		],
		highlights: [
			"Problem Solver",
			"Full Stack Developer",
			"Continuous Learner",
		],
	},
	stats: [
		{
			label: "Projects Built",
			value: 10,
			suffix: "+",
			description: "Personal and academic builds",
		},
		{
			label: "DSA Problems Solved",
			value: 250,
			suffix: "+",
			description: "Practice across core topics",
		},
	] satisfies StatItem[],
	currentlyLearning: [
		{ name: "System Design", note: "Foundations" },
		{ name: "Next.js", note: "Advanced patterns" },
		{ name: "Docker", note: "Deployment workflows" },
		{ name: "TypeScript", note: "Deeper type safety" },
	] satisfies LearningItem[],
	techStack: [
		{ name: "TypeScript", icon: SiTypescript, color: "text-blue-400" },
		{ name: "JavaScript", icon: SiJavascript, color: "text-yellow-300" },
		{ name: "React", icon: SiReact, color: "text-cyan-400" },
		{ name: "Next.js", icon: SiNextdotjs, color: "text-white" },
		{ name: "Node.js", icon: SiNodedotjs, color: "text-green-500" },
		{ name: "Express", icon: SiExpress, color: "text-white/90" },
		{ name: "MongoDB", icon: SiMongodb, color: "text-green-500" },
		{ name: "MySQL", icon: SiMysql, color: "text-blue-400" },
		{ name: "C++", icon: SiCplusplus, color: "text-blue-400" },
		{ name: "Python", icon: SiPython, color: "text-yellow-400" },
		{ name: "Git", icon: SiGit, color: "text-orange-500" },
		{ name: "GitHub", icon: SiGithub, color: "text-white" },
		{ name: "Tailwind CSS", icon: SiTailwindcss, color: "text-cyan-300" },
		{ name: "Docker", icon: SiDocker, color: "text-blue-400" },
	] satisfies TechItem[],
};

export const journeyMilestones: JourneyMilestone[] = [
	{
		id: "class-10",
		period: "2021",
		title: "Class 10th",
		institution: "Kendriya Vidyalaya No.1, Bhopal",
		grade: "94.6%",
		status: "completed",
	},
	{
		id: "class-12",
		period: "2023",
		title: "Class 12th",
		institution: "Kendriya Vidyalaya No.1,Bhopal",
		grade: "84.6%",
		status: "completed",
	},
	{
		id: "college",
		period: "2023 — Present",
		title: "B.Tech CSE",
		institution: "VIT Bhopal University",
		grade: "8.68 GPA",
		status: "current",
	},
];

export const beyondCodeConfig = {
	intro: {
		eyebrow: "Beyond the Code",
		title: "More than just a developer.",
	},

	// Keep your existing hobbies and replace placeholder details later.
	hobbies: [
		{
			title: "Creative Exploration",
			description: "Add a hobby you enjoy and what it means to you.",
			image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
		},
		{
			title: "Learning New Things",
			description: "Add another hobby or interest outside coding.",
			image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80",
		},
	] satisfies HobbyCard[],

	// Personal philosophy
	philosophy: {
		text: "First make it happen. Then improve it.",
		author: "Personal philosophy",
	},

	// Formula 1
	f1: {
		title: "Formula 1",
		description: "The speed, competition, strategy and thrill of racing.",
		logoImage: "mv.svg", // Replace with your SVG path
		fanLine: "Max Verstappen fan.",
		catchphrase: "Simply lovely.",
	},

	// Music
	music: {
		title: "Music",
		description:
			"A mix of English and Hindi songs. Different languages, different vibes, but always something worth listening to.",
		languages: ["English", "Hindi"],
		playlistUrl:
			"https://music.youtube.com/playlist?list=PLmLrlbBxNxrWf6qUFaTjtnFkfM41Gwyvf&si=7PnX7bulrTC65r_z&drli=1", // Add your YouTube Music playlist URL
	},

	// One Piece
	onePiece: {
		title: "One Piece",
		quote: "If you don't take risks, you can't create a future.",
		image: "onePiece.jpg", // Replace with your background image
	},

	// Linux & Arch
	linux: {
		title: "Linux & Ricing",
		description:
			"I enjoy exploring Linux, customizing my desktop environment, experimenting with window managers, and making my system truly my own. Tweaking configurations and building a setup from scratch is a hobby of its own.",
		archLogo: "arch.svg",
		tagline: "I use Arch BTW.",
		subline: "Built, customized & configured.",
		dotfilesUrl: "https://github.com/AkioAtom/dotfiles",
	},
};
