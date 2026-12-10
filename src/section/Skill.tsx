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
	const { skills } = portfolioData;

	return (
		<section id="skills" className="relative min-h-full my-37.5 z-10 w-full max-w-272 mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-20 lg:py-25 flex flex-col gap-12 md:gap-16 lg:gap-24 rounded-t-4xl">
			{/* Heading */}
			<div className="w-3xs relative inline-block px-6 sm:px-8 md:px-10 py-4 sm:py-5 md:py-6">
				<span className="absolute top-0 right-0 w-3 sm:w-4 h-3 sm:h-4 border-t-2 border-r-2 border-white"></span>
				<span className="absolute bottom-0 left-0 w-3 sm:w-4 h-3 sm:h-4 border-b-2 border-l-2 border-white"></span>

				<h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-[Doto]">
					{skills.heading}
				</h2>
			</div>

			{/* Categories */}
			<div className="flex flex-col gap-12 m-auto font-mono">
				{skills.categories.map((categoryData) => (
					<div key={categoryData.category}>
						{/* Category Title */}
						<h3 className="text-2xl font-semibold text-white mb-6">
							{categoryData.category}
						</h3>

						{/* Skills */}
						<div className="flex flex-wrap gap-4 ml-0 sm:ml-10">
							{categoryData.skills.map((skill) => {
								const Icon = SKILL_ICONS[skill.icon];

								return (
									<div
										key={skill.name}
										className="
											group
											flex items-center gap-3
											px-5 py-3
											rounded-xl
											bg-white/3
											border border-white/10
											backdrop-blur-md
											hover:border-white/20
											hover:bg-white/5
											transition-all duration-300
											cursor-default
										"
									>
										{Icon && (
											<Icon
												className={`text-xl ${skill.iconColor} group-hover:scale-110 transition-transform duration-300`}
											/>
										)}

										<span className="text-white/90 text-sm md:text-base font-medium">
											{skill.name}
										</span>
									</div>
								);
							})}
						</div>
					</div>
				))}
			</div>
		</section>
	);
}

export default Skill;
