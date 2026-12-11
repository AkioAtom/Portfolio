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
			className="relative min-h-full my-24 z-10 w-full max-w-272 mx-auto px-4 sm:px-6 flex flex-col gap-16 md:gap-24"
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
						{projects.eyebrow}
					</p>
				</div>
				<h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight">
					{projects.heading}
				</h2>
				<p className="text-white/50 text-lg leading-relaxed mt-2">
					{projects.description}
				</p>
			</motion.div>

			{/* Projects List (Vertical Stack) */}
			<div className="flex flex-col w-full">
				{projectItems.map((project, index) => (
					<ProjectCard
						key={project.name}
						project={project}
						index={index}
						codeLabel={projects.actions.codeLabel}
						liveDemoLabel={projects.actions.liveDemoLabel}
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
							{projects.archive.label}
						</p>
					</div>

					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
						{projects.archive.items.map((proj) => (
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
