// import { Github, ExternalLink, type LucideIcon } from "lucide-react";
// import SpotlightCard from "./SpotlightCard";

// export interface Feature {
// 	name: string;
// 	about: string;
// 	icon: LucideIcon;
// }

// export interface ProjectProps {
// 	name: string;
// 	about: string;
// 	features: Feature[];
// 	tags: string[];
// 	code: string;
// 	live_demo?: string;
// }

// interface ProjectCardProps {
// 	project: ProjectProps;
// }

// function ProjectCard({ project }: ProjectCardProps) {
// 	return (
// 		<SpotlightCard
// 			spotlightColor="rgba(239, 68, 68, 0.5)"
// 			className="w-full rounded-2xl border border-white/20 bg-black-mat backdrop-blur-md"
// 		>
// 			<div className="p-6 flex flex-col gap-6">
// 			{/* Project Name */}
// 			<div className="flex flex-col gap-3">
// 				<h1 className="text-3xl font-bold text-white">
// 					{project.name}
// 				</h1>

// 				<p className="text-white/60 text-base leading-relaxed">
// 					{project.about}
// 				</p>
// 			</div>

// 			{/* Features */}
// 			<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
// 				{project.features.map((feature, index) => {
// 					const Icon = feature.icon;

// 					return (
// 						<div
// 							key={index}
// 							className="
// 								border border-white/30
// 								rounded-xl
// 								p-4
// 								bg-white/5
// 								flex flex-col gap-2
// 							"
// 						>
// 							<div className="flex items-center gap-2">
// 								{Icon && (
// 									<Icon className="text-white w-5 h-5" />
// 								)}

// 								<h3 className="text-white text-lg font-semibold">
// 									{feature.name}
// 								</h3>
// 							</div>

// 							<p className="text-white/50 text-sm leading-relaxed">
// 								{feature.about}
// 							</p>
// 						</div>
// 					);
// 				})}
// 			</div>

// 			{/* Tags */}
// 			<div className="flex flex-wrap gap-3">
// 				{project.tags.map((tag, index) => (
// 					<div
// 						key={index}
// 						className="
// 							px-4 py-1.5
// 							rounded-full
// 							border border-white/30
// 							bg-white/10
// 							text-white/80
// 							text-sm
// 						"
// 					>
// 						{tag}
// 					</div>
// 				))}
// 			</div>

// 			{/* Buttons */}
// 			<div className="flex flex-wrap gap-4 pt-2">
// 				<a
// 					href={project.code}
// 					target="_blank"
// 					rel="noreferrer"
// 					className="
// 						px-5 py-2.5
// 						rounded-xl
// 						border border-white/50
// 						bg-white/10
// 						text-white
// 						flex items-center gap-2
// 						hover:bg-white/20
// 						transition-all duration-300
// 					"
// 				>
// 					<Github size={18} />
// 					Code
// 				</a>

// 				{project.live_demo && (
// 					<a
// 						href={project.live_demo}
// 						target="_blank"
// 						rel="noreferrer"
// 						className="
// 							px-5 py-2.5
// 							rounded-xl
// 							border border-white/50
// 							bg-white
// 							text-black
// 							font-medium
// 							flex items-center gap-2
// 							hover:bg-white/80
// 							transition-all duration-300
// 						"
// 					>
// 						<ExternalLink size={18} />
// 						{liveDemoLabel}
// 					</a>
// 				)}
// 			</div>
// 		</div>
// 		</SpotlightCard>
// 	);
// }

// export default ProjectCard;

import { Github, ExternalLink, type LucideIcon } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export interface Feature {
	name: string;
	about: string;
	icon: LucideIcon;
}

export interface ProjectProps {
	name: string;
	about: string;
	features: Feature[];
	tags: string[];
	code: string;
	live_demo?: string;
}

interface ProjectCardProps {
	project: ProjectProps;
	index: number;
	codeLabel: string;
	liveDemoLabel: string;
}

function ProjectCard({ project, index, codeLabel, liveDemoLabel }: ProjectCardProps) {
	const reduceMotion = useReducedMotion();

	return (
		<motion.div
			initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 40 }}
			whileInView={{ opacity: 1, y: 0 }}
			viewport={{ once: true, margin: "-10%" }}
			transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
			className="group relative w-full border-t border-white/10 pt-8 pb-12 flex flex-col lg:flex-row gap-10 lg:gap-16"
		>
			{/* Left Column: Number & Title */}
			<div className="lg:w-1/3 flex flex-col gap-4">
				<span className="text-sm font-mono text-red-400/80">
					{String(index + 1).padStart(2, "0")}
				</span>
				<h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white/90 tracking-tight group-hover:text-white transition-colors duration-300">
					{project.name}
				</h2>

				{/* Tags */}
				<div className="flex flex-wrap gap-2 mt-2">
					{project.tags.map((tag, i) => (
						<span
							key={i}
							className="text-xs font-mono text-white/40 px-2.5 py-1 rounded-md bg-white/3 border border-white/5"
						>
							{tag}
						</span>
					))}
				</div>
			</div>

			{/* Right Column: Details & Features */}
			<div className="lg:w-2/3 flex flex-col gap-8">
				<p className="text-white/60 text-base sm:text-lg leading-relaxed max-w-2xl">
					{project.about}
				</p>

				{/* Features List - Minimalist Spec Sheet */}
				<div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 mt-2">
					{project.features.map((feature, i) => {
						const Icon = feature.icon;
						return (
							<div
								key={i}
								className="flex flex-col gap-2 group/feat"
							>
								<div className="flex items-center gap-2.5 text-white/80">
									{Icon && (
										<Icon className="w-4 h-4 text-red-400/70 group-hover/feat:text-red-400 transition-colors" />
									)}
									<h3 className="text-sm font-medium tracking-wide">
										{feature.name}
									</h3>
								</div>
								<p className="text-white/40 text-sm leading-relaxed pl-6">
									{feature.about}
								</p>
							</div>
						);
					})}
				</div>

				{/* Actions */}
				<div className="flex items-center gap-6 pt-4 mt-auto">
					<a
						href={project.code}
						target="_blank"
						rel="noreferrer"
						className="flex items-center gap-2 text-sm font-medium text-white/50 hover:text-white transition-colors"
					>
						<Github size={16} />
						{codeLabel}
					</a>

					{project.live_demo && (
						<a
							href={project.live_demo}
							target="_blank"
							rel="noreferrer"
							className="flex items-center gap-2 text-sm font-medium text-white group/link"
						>
							<span className="relative overflow-hidden">
								{liveDemoLabel}
								<span className="absolute bottom-0 left-0 w-full h-px bg-white/30 group-hover/link:bg-white transition-colors" />
							</span>
							<ExternalLink
								size={14}
								className="text-white/70 group-hover/link:text-white group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 transition-transform"
							/>
						</a>
					)}
				</div>
			</div>
		</motion.div>
	);
}

export default ProjectCard;
