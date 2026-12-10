// import ProjectCard from "@/components/ui/ProjectCard";
// import type { ProjectProps } from "@/components/ui/ProjectCard";
// import { Shield, Bot, Search, Cloud, type LucideIcon } from "lucide-react";
// import portfolioData from "@/data/portfolio";

// const FEATURE_ICONS: Record<string, LucideIcon> = {
// 	Shield,
// 	Bot,
// 	Search,
// 	Cloud,
// };

// function Project() {
// 	const { projects } = portfolioData;

// 	const projectItems: ProjectProps[] = projects.items.map((project) => ({
// 		name: project.name,
// 		about: project.about,
// 		features: project.features.map((feature) => ({
// 			name: feature.name,
// 			about: feature.about,
// 			icon: FEATURE_ICONS[feature.icon],
// 		})),
// 		tags: project.tags,
// 		code: project.code,
// 		live_demo: project.live_demo,
// 	}));

// 	return (
// 		<section
// 			id="projects"
// 			className="relative min-h-full my-37.5 z-10 w-full max-w-272 mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 lg:py-25 flex flex-col gap-12 md:gap-16 lg:gap-24 rounded-t-4xl"
// 		>
// 			{/* Heading */}
// 			<div className="w-3xs relative inline-block px-6 sm:px-8 md:px-10 py-4 sm:py-5 md:py-6">
// 				<span className="absolute top-0 right-0 w-3 sm:w-4 h-3 sm:h-4 border-t-2 border-r-2 border-white" />
// 				<span className="absolute bottom-0 left-0 w-3 sm:w-4 h-3 sm:h-4 border-b-2 border-l-2 border-white" />

// 				<h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-[Doto]">
// 					{projects.heading}
// 				</h2>
// 			</div>

// 			{/* Projects */}
// 			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
// 				{projectItems.map((project) => (
// 					<ProjectCard key={project.name} project={project} />
// 				))}
// 			</div>
// 		</section>
// 	);
// }

// export default Project;

import ProjectCard from "@/components/ui/ProjectCard";
import type { ProjectProps } from "@/components/ui/ProjectCard";
import { Shield, Bot, Search, Cloud, type LucideIcon, ArrowUpRight } from "lucide-react";
import portfolioData from "@/data/portfolio";
import { motion, useReducedMotion } from "motion/react";

const FEATURE_ICONS: Record<string, LucideIcon> = {
	Shield,
	Bot,
	Search,
	Cloud,
};

function Project() {
	const { projects } = portfolioData;
	const reduceMotion = useReducedMotion();

	const projectItems: ProjectProps[] = projects.items.map((project) => ({
		name: project.name,
		about: project.about,
		features: project.features.map((feature) => ({
			name: feature.name,
			about: feature.about,
			icon: FEATURE_ICONS[feature.icon],
		})),
		tags: project.tags,
		code: project.code,
		live_demo: project.live_demo,
	}));

	return (
		<section
			id="projects"
			className="relative min-h-full my-24 z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 flex flex-col gap-16 md:gap-24"
		>
			{/* Heading - Editorial Style */}
			<motion.div
				initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
				whileInView={{ opacity: 1, y: 0 }}
				viewport={{ once: true }}
				transition={{ duration: 0.6, ease: "easeOut" }}
				className="flex flex-col gap-4 max-w-3xl"
			>
				<div className="flex items-center gap-3">
					<span className="h-px w-8 bg-red-500/50" />
					<p className="text-xs font-mono tracking-[0.2em] uppercase text-red-400">
						Selected Work
					</p>
				</div>
				<h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight">
					{projects.heading || "Things I've Built"}
				</h2>
				<p className="text-white/50 text-lg leading-relaxed mt-2">
					A collection of projects that showcase my focus on scalable
					architecture, clean interfaces, and solving real-world
					problems.
				</p>
			</motion.div>

			{/* Projects List (Vertical Stack) */}
			<div className="flex flex-col w-full">
				{projectItems.map((project, index) => (
					<ProjectCard
						key={project.name}
						project={project}
						index={index}
					/>
				))}
				{/* Additional Projects - Minimal Grid */}
				<motion.div
					initial={
						reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
					}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true }}
					transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
					className="mt-16 pt-16 border-t border-white/10"
				>
					<div className="flex items-center gap-3 mb-8">
						<span className="h-px w-8 bg-white/20" />
						<p className="text-xs font-mono tracking-[0.2em] uppercase text-white/40">
							Archive
						</p>
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
						{[
							{
								name: "Algorithm Visualizer",
								link: "https://github.com/...",
							},
							{
								name: "Weather CLI",
								link: "https://github.com/...",
							},
							{
								name: "Markdown Editor",
								link: "https://github.com/...",
							},
							{
								name: "URL Shortener",
								link: "https://github.com/...",
							},
							{
								name: "Terminal Portfolio",
								link: "https://github.com/...",
							},
						].map((proj) => (
							<a
								key={proj.name}
								href={proj.link}
								target="_blank"
								rel="noreferrer"
								className="group flex items-center justify-between py-2 text-white/50 hover:text-white transition-colors border-b border-transparent hover:border-white/20"
							>
								<span className="text-base font-medium">
									{proj.name}
								</span>
								<ArrowUpRight
									size={16}
									className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
								/>
							</a>
						))}
					</div>
				</motion.div>
				{/* Bottom border for the last item */}
				<div className="border-b border-white/10 w-full" />
			</div>
		</section>
	);
}

export default Project;