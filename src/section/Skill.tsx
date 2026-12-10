// import {
// 	SiCplusplus,
// 	SiPython,
// 	SiJavascript,
// 	SiTypescript,
// 	SiHtml5,
// 	SiCss,
// 	SiReact,
// 	SiTailwindcss,
// 	SiNodedotjs,
// 	SiExpress,
// 	SiNextdotjs,
// 	SiMongodb,
// 	SiMysql,
// 	SiGit,
// 	SiGithub,
// 	SiLinux,
// 	SiPostman,
// 	SiZedindustries,
// 	SiShadcnui,
// 	SiVite,
// 	SiDocker,
// } from "react-icons/si";
// import type { IconType } from "react-icons";
// import { VscCode } from "react-icons/vsc";
// import portfolioData from "@/data/portfolio";

// const SKILL_ICONS: Record<string, IconType> = {
// 	SiCplusplus,
// 	SiPython,
// 	SiJavascript,
// 	SiTypescript,
// 	SiHtml5,
// 	SiCss,
// 	SiReact,
// 	SiTailwindcss,
// 	SiNodedotjs,
// 	SiExpress,
// 	SiNextdotjs,
// 	SiMongodb,
// 	SiMysql,
// 	SiGit,
// 	SiGithub,
// 	SiLinux,
// 	SiPostman,
// 	SiZedindustries,
// 	SiShadcnui,
// 	SiVite,
// 	SiDocker,
// 	VscCode,
// };

// function Skill() {
// 	const { skills } = portfolioData;

// 	return (
// 		<section id="skills" className="relative min-h-full my-37.5 z-10 w-full max-w-272 mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 lg:py-25 flex flex-col gap-12 md:gap-16 lg:gap-24 rounded-t-4xl">
// 			{/* Heading */}
// 			<div className="w-3xs relative inline-block px-6 sm:px-8 md:px-10 py-4 sm:py-5 md:py-6">
// 				<span className="absolute top-0 right-0 w-3 sm:w-4 h-3 sm:h-4 border-t-2 border-r-2 border-white"></span>
// 				<span className="absolute bottom-0 left-0 w-3 sm:w-4 h-3 sm:h-4 border-b-2 border-l-2 border-white"></span>

// 				<h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-[Doto]">
// 					{skills.heading}
// 				</h2>
// 			</div>

// 			{/* Categories */}
// 			<div className="flex flex-col gap-12 m-auto font-mono">
// 				{skills.categories.map((categoryData) => (
// 					<div key={categoryData.category}>
// 						{/* Category Title */}
// 						<h3 className="text-2xl font-semibold text-white mb-6">
// 							{categoryData.category}
// 						</h3>

// 						{/* Skills */}
// 						<div className="flex flex-wrap gap-4 ml-0 sm:ml-10">
// 							{categoryData.skills.map((skill) => {
// 								const Icon = SKILL_ICONS[skill.icon];

// 								return (
// 									<div
// 										key={skill.name}
// 										className="
// 											group
// 											flex items-center gap-3
// 											px-5 py-3
// 											rounded-xl
// 											bg-white/3
// 											border border-white/10
// 											backdrop-blur-md
// 											hover:border-white/20
// 											hover:bg-white/5
// 											transition-all duration-300
// 											cursor-default
// 										"
// 									>
// 										{Icon && (
// 											<Icon
// 												className={`text-xl ${skill.iconColor} group-hover:scale-110 transition-transform duration-300`}
// 											/>
// 										)}

// 										<span className="text-white/90 text-sm md:text-base font-medium">
// 											{skill.name}
// 										</span>
// 									</div>
// 								);
// 							})}
// 						</div>
// 					</div>
// 				))}
// 			</div>
// 		</section>
// 	);
// }

// export default Skill;

import {
	SiCplusplus,
	SiPython,
	SiJavascript,
	SiTypescript,
	SiHtml5,
	SiCss,
	SiReact,
	SiTailwindcss,
	SiNodedotjs,
	SiExpress,
	SiNextdotjs,
	SiMongodb,
	SiMysql,
	SiGit,
	SiGithub,
	SiLinux,
	SiPostman,
	SiZedindustries,
	SiShadcnui,
	SiVite,
	SiDocker,
} from "react-icons/si";
import type { IconType } from "react-icons";
import { VscCode } from "react-icons/vsc";
import portfolioData from "@/data/portfolio";
import { motion, useReducedMotion } from "motion/react";

const SKILL_ICONS: Record<string, IconType> = {
	SiCplusplus,
	SiPython,
	SiJavascript,
	SiTypescript,
	SiHtml5,
	SiCss,
	SiReact,
	SiTailwindcss,
	SiNodedotjs,
	SiExpress,
	SiNextdotjs,
	SiMongodb,
	SiMysql,
	SiGit,
	SiGithub,
	SiLinux,
	SiPostman,
	SiZedindustries,
	SiShadcnui,
	SiVite,
	SiDocker,
	VscCode,
};

function Skill() {
	const reduceMotion = useReducedMotion();
	const { skills } = portfolioData;

	const reveal = (delay = 0) => ({
		initial: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
		whileInView: { opacity: 1, y: 0 },
		viewport: { once: true, margin: "-10% 0px" },
		transition: { duration: 0.6, ease: "easeOut" as const, delay },
	});

	return (
		<section
			id="skills"
			className="relative min-h-full my-24 z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8 flex flex-col gap-16"
		>
			{/* Section Heading - Editorial Style */}
			<motion.div {...reveal(0)} className="flex flex-col gap-4">
				<div className="flex items-center gap-3">
					<span className="h-px w-8 bg-red-500/50" />
					<p className="text-xs font-mono tracking-[0.2em] uppercase text-red-400">
						Toolkit
					</p>
				</div>
				<h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight">
					{skills.heading || "Technical Skills"}
				</h2>
				<p className="text-white/50 text-base sm:text-lg max-w-xl leading-relaxed mt-2">
					The technologies, languages, and tools I use to build
					scalable systems and intuitive interfaces.
				</p>
			</motion.div>

			{/* Skills List - Row Based */}
			<div className="flex flex-col border-t border-white/10">
				{skills.categories.map((categoryData, index) => (
					<motion.div
						key={categoryData.category}
						{...reveal(0.1 + index * 0.05)}
						className="group flex flex-col md:flex-row md:items-center justify-between py-8 sm:py-10 border-b border-white/10 hover:bg-white/2 transition-colors duration-300 -mx-4 px-4 sm:-mx-6 sm:px-6 rounded-xl"
					>
						{/* Category Title & Number */}
						<div className="flex items-baseline gap-4 mb-4 md:mb-0 md:w-1/3 shrink-0">
							<span className="text-xs font-mono text-white/30">
								0{index + 1}
							</span>
							<h3 className="text-xl sm:text-2xl font-medium text-white/90 group-hover:text-white transition-colors">
								{categoryData.category}
							</h3>
						</div>

						{/* Skills with Icons */}
						<div className="flex flex-wrap gap-x-6 gap-y-3 md:w-2/3 md:justify-start">
							{categoryData.skills.map((skill) => {
								const Icon = SKILL_ICONS[skill.icon];

								return (
									<div
										key={skill.name}
										className="flex items-center gap-2.5 group/skill"
									>
										{Icon && (
											<Icon
												className={`text-lg ${skill.iconColor || "text-white/60"} opacity-70 group-hover/skill:opacity-100 group-hover/skill:scale-110 transition-all duration-300`}
											/>
										)}
										<span className="text-white/60 text-sm font-mono group-hover/skill:text-white/90 transition-colors">
											{skill.name}
										</span>
									</div>
								);
							})}
						</div>
					</motion.div>
				))}
			</div>
		</section>
	);
}

export default Skill;