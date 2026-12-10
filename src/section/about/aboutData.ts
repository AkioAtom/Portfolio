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
	description: string;
	achievements: string[];
	status: "completed" | "current" | "upcoming";
	logo?: string;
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
		highlights: ["Problem Solver", "Full Stack Developer", "Continuous Learner"],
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
		period: "Year • Add details",
		title: "Class 10th",
		institution: "School Name (add your school)",
		description:
			"Built the foundation for my academic journey and developed an early curiosity for technology and problem-solving.",
		achievements: ["Add a key achievement or highlight", "Add another milestone detail"],
		status: "completed",
	},
	{
		id: "class-12",
		period: "Year • Add details",
		title: "Class 12th",
		institution: "School Name (add your school)",
		description:
			"Continued exploring my interests and chose a path that led me deeper into computing and engineering.",
		achievements: ["Add a key achievement or highlight", "Add another milestone detail"],
		status: "completed",
	},
	{
		id: "college",
		period: "2023 — Present",
		title: "B.Tech in Computer Science and Engineering",
		institution: "VIT Bhopal University",
		description:
			"Strengthening my fundamentals in computer science while building projects, practicing DSA, and exploring full-stack development.",
		achievements: [
			"Building real-world development projects",
			"Practicing DSA and core CS fundamentals",
		],
		status: "current",
	},
	{
		id: "career",
		period: "Future milestone",
		title: "Professional Career",
		institution: "Company Name (to be added)",
		description:
			"The next chapter: applying my skills in a professional environment, contributing to meaningful products, and growing with a team.",
		achievements: [
			"Role / position (add later)",
			"Responsibilities and impact (add later)",
		],
		status: "upcoming",
	},
];

export const beyondCodeConfig = {
	intro: {
		eyebrow: "Beyond the Code",
		title: "More than just a developer.",
		description:
			"Outside of building software, I enjoy the things that keep me creative, balanced, and curious. This space is a glimpse into the interests and experiences that shape how I think and who I am. (Replace this with your personal story.)",
	},
	hobbies: [
		{
			title: "Creative Exploration",
			description: "Add a hobby you enjoy and what it means to you.",
			image:
				"https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80",
		},
		{
			title: "Learning New Things",
			description: "Add another hobby or interest outside coding.",
			image:
				"https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=80",
		},
	] satisfies HobbyCard[],
	sports: {
		title: "Sports & Activities",
		description:
			"Add the sports or physical activities you enjoy. This helps show your energy and balance outside of tech.",
		items: ["Add a sport", "Add an activity", "Add another interest"],
	},
	music: {
		title: "Music",
		description:
			"A placeholder for the genres, artists, or playlists that keep you in flow. Add your real favorites when you're ready.",
		genres: ["Lo-fi", "Focus", "Add your genre"],
	},
	travel: {
		title: "Travel & Exploration",
		description:
			"I enjoy discovering new places, perspectives, and experiences. Add your favorite destinations or travel memories here.",
		image:
			"https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1200&q=80",
	},
	communities: {
		title: "Communities & Extracurriculars",
		description:
			"Add clubs, communities, volunteering, or leadership experiences you’ve been part of.",
		items: [
			"Community / club name (add details)",
			"Volunteer or extracurricular activity (add details)",
			"Leadership or team experience (add details)",
		],
	},
	quote: {
		text: "Build with curiosity. Improve with consistency.",
		author: "Personal philosophy (editable)",
	},
};
