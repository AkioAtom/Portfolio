import { ArrowRight } from "lucide-react";
import { SiGithub, SiLeetcode } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import type { IconType } from "react-icons";
import portfolioData, { getSocialLinks } from "@/data/portfolio";

const SOCIAL_ICONS: Record<string, IconType> = {
	github: SiGithub,
	linkedin: FaLinkedin,
	leetcode: SiLeetcode,
};

function Hero() {
	const { personalInfo, hero } = portfolioData;

	const scrollToSection = (sectionId: string) => {
		document
			.getElementById(sectionId)
			?.scrollIntoView({ behavior: "smooth" });
	};

	return (
		<div
			id="hero"
			className="relative min-h-screen w-full flex justify-center items-center px-4"
		>
			<div className="flex w-full max-w-272 mx-auto flex-col items-center">
				<h1 className="text-white/90 text-[80px] font-bold text-center leading-none m-0">
					{personalInfo.name}
				</h1>
				<div className="text-white/40 text-[80px] font-bold leading-none -mt-1 text-center">
					Full Stack Developer
				</div>
				<p className="text-white/70 mb-4 mt-6 text-center lg:text-2xl px-4 w-full max-w-162.5">
					I build intuitive user interfaces and engineer scalable
					backend systems, turning ideas into reliable, user-focused
					digital experiences.
				</p>
				<div className="flex flex-col sm:flex-row items-center gap-5 font-medium pb-5">
					<button
						className="bg-red-500 py-3 px-4 rounded-full flex gap-2 whitespace-nowrap"
						onClick={() =>
							scrollToSection(hero.primaryCta.targetSectionId)
						}
					>
						{hero.primaryCta.label} <ArrowRight />
					</button>

					<button
						className="bg-black-gradient px-4 py-3 rounded-full text-white/80"
						onClick={() =>
							scrollToSection(hero.secondaryCta.targetSectionId)
						}
					>
						{hero.secondaryCta.label}
					</button>
				</div>
				<div className="flex items-center gap-4">
					{getSocialLinks(hero.socialLinkIds).map((link) => {
						const Icon = SOCIAL_ICONS[link.id];

						return (
							<a
								key={link.id}
								href={link.url}
								target="_blank"
								rel="noopener noreferrer"
								aria-label={link.label}
								className="w-11 h-11 flex items-center justify-center rounded-full bg-black-gradient text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
							>
								{Icon && <Icon size={22} />}
							</a>
						);
					})}
				</div>
			</div>
		</div>
	);
}

export default Hero;
