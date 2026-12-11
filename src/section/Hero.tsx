import { motion, type Variants } from "motion/react";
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

const rise: Variants = {
	hidden: { opacity: 0, y: 24 },
	show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

function Hero() {
	const { personalInfo, hero } = portfolioData;

	const scrollToSection = (sectionId: string) => {
		document
			.getElementById(sectionId)
			?.scrollIntoView();
	};

	return (
		<div
			id="hero"
			className="relative min-h-svh pt-16 pb-8 w-full flex justify-center items-center px-4"
		>
			<motion.div
				initial="hidden"
				animate="show"
				transition={{ staggerChildren: 0.1 }}
				className="flex w-full max-w-272 mx-auto flex-col items-center"
			>
				<motion.h1 variants={rise} className="text-white/90 text-[clamp(2.75rem,10vw,5rem)] font-bold text-center leading-none m-0">
					{personalInfo.name}
				</motion.h1>
				<motion.div variants={rise} className="text-white/40 text-[clamp(2rem,8vw,5rem)] font-bold leading-none -mt-1 text-center">
					{personalInfo.title}
				</motion.div>
				<motion.p variants={rise} className="text-white/70 mb-6 mt-6 text-center text-base lg:text-2xl px-4 w-full max-w-162.5">
					{personalInfo.tagline}
				</motion.p>
				<motion.div variants={rise} className="flex flex-col sm:flex-row items-center gap-5 font-medium pb-5">
					<button
						className="bg-red-500 text-[#fff] transition-transform hover:scale-105 active:scale-95 py-3 px-4 rounded-full flex gap-2 whitespace-nowrap"
						onClick={() =>
							scrollToSection(hero.primaryCta.targetSectionId)
						}
					>
						{hero.primaryCta.label} <ArrowRight />
					</button>

					<button
						className="bg-black-gradient transition-transform hover:scale-105 active:scale-95 px-4 py-3 rounded-full text-white/80"
						onClick={() =>
							scrollToSection(hero.secondaryCta.targetSectionId)
						}
					>
						{hero.secondaryCta.label}
					</button>
				</motion.div>
				<motion.div variants={rise} className="flex items-center gap-4">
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
				</motion.div>
			</motion.div>
		</div>
	);
}

export default Hero;
