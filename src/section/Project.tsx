import ProjectCard from "@/components/ui/ProjectCard";
import type { ProjectProps } from "@/components/ui/ProjectCard";
import { Shield, Bot, Search, Cloud, type LucideIcon } from "lucide-react";
import portfolioData from "@/data/portfolio";

const FEATURE_ICONS: Record<string, LucideIcon> = {
	Shield,
	Bot,
	Search,
	Cloud,
};

function Project() {
	const { projects } = portfolioData;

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
			className="relative min-h-full my-37.5 z-10 px-4 sm:px-8 md:px-16 lg:px-62.5 py-12 sm:py-16 md:py-20 lg:py-25 flex flex-col gap-12 md:gap-16 lg:gap-24 mx-5 rounded-t-4xl"
		>
			{/* Heading */}
			<div className="w-3xs relative inline-block px-6 sm:px-8 md:px-10 py-4 sm:py-5 md:py-6">
				<span className="absolute top-0 right-0 w-3 sm:w-4 h-3 sm:h-4 border-t-2 border-r-2 border-white" />
				<span className="absolute bottom-0 left-0 w-3 sm:w-4 h-3 sm:h-4 border-b-2 border-l-2 border-white" />

				<h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-[Doto]">
					{projects.heading}
				</h2>
			</div>

			{/* Projects */}
			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				{projectItems.map((project) => (
					<ProjectCard key={project.name} project={project} />
				))}
			</div>
		</section>
	);
}

export default Project;
