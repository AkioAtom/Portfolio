import { motion } from "motion/react";
import { ArrowUpRight, Mail, FileText, MapPin } from "lucide-react";
import ParticleText from "@/components/ui/ParticleText";
import portfolioData, { getSocialLinks } from "@/data/portfolio";

export default function ContactMe() {
	const currentYear = new Date().getFullYear();
	const { personalInfo, resume, navigation, contact } = portfolioData;
	const contactSocialLinks = getSocialLinks(contact.socialLinkIds);

	return (
		<section
			id="contact"
			className="relative w-full overflow-hidden pt-24 pb-8 border-t border-white/5"
		>
			<div className="w-full max-w-272 mx-auto px-4 sm:px-6 flex flex-col gap-20 md:gap-28">
				{/* Background ambient glow */}
				<div className="absolute top-0 left-1/2 -translate-x-1/2 w-200 h-100 bg-white/2 blur-[120px] rounded-full pointer-events-none" />

				<div className="w-full relative z-10 flex flex-col gap-20">
					{/* Top Section: Contact & Resume */}
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
						{/* Left: CTA & Email */}
						<motion.div
							initial={{ opacity: 0, y: 20 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true }}
							transition={{ duration: 0.6 }}
							className="flex flex-col items-start gap-6"
						>
							<div className="flex items-center gap-2 text-red-400 text-xs font-mono tracking-widest uppercase">
								<span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
								<span>{contact.availability}</span>
							</div>

							<h2 className="text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight leading-[1.1]">
								{contact.headingLine1} <br />
								<span className="text-white/40">
									{contact.headingLine2}
								</span>
							</h2>

							<a href={`mailto:${personalInfo.email}`} className="group max-w-full break-all flex items-center gap-3 text-lg sm:text-2xl text-white/80 hover:text-white transition-colors mt-4 border-b border-white/20 pb-2">
								{personalInfo.email}
								<ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-red-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
							</a>

							<div className="flex flex-wrap items-center gap-4 mt-6">
								<a
									href={`mailto:${personalInfo.email}`}
									className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-medium hover:bg-white/90 transition-colors"
								>
									<Mail size={18} />
									{contact.emailLabel}
								</a>
								<a
									href={resume.url}
									target="_blank"
									rel="noreferrer"
									className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors"
								>
									<FileText size={18} />
									{contact.resumeLabel}
								</a>
							</div>
						</motion.div>

						{/* Right: Visual Element (Resume/Image Stacks) */}
						<motion.div
							initial={{ opacity: 0, scale: 0.95 }}
							whileInView={{ opacity: 1, scale: 1 }}
							viewport={{ once: true }}
							transition={{ duration: 0.8, delay: 0.2 }}
							className="relative h-75 sm:h-100 w-full flex items-center justify-center lg:justify-end lg:pr-12"
						>
							{/* Abstract visual representation of your resume/image */}
							<div className="relative w-64 h-80 sm:w-72 sm:h-96">
								{/* Front Card (Profile) */}
								<div className="absolute bottom-0 left-0 w-full h-full bg-white/10 rounded-2xl shadow-2xl overflow-hidden border border-white/20 flex flex-col items-center justify-center gap-4 p-6">
									{/* Circular Photo */}
									<div className="size-60 rounded-full overflow-hidden shadow-lg ring-1 ring-black/5 group">
										<img
											src={contact.profileImage}
											alt={personalInfo.name}
											className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
										/>
									</div>

									{/* Info below the photo */}
									<div className="text-center">
										<p className="font-semibold text-lg">
											{personalInfo.name}
										</p>
										<p className="text-gray-500 text-sm font-mono">
											{personalInfo.title}
										</p>
									</div>
								</div>
							</div>
						</motion.div>
					</div>
					{/* Divider */}
					<div className="w-full h-px bg-linear-to-r from-transparent via-white/10 to-transparent" />
					{/* Bottom Section: Links & footer */}
					<div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
						{/* Brand & Location */}
						<div className="md:col-span-5 flex flex-col gap-4">
							<div className="flex items-center gap-2">
								<img
									src={personalInfo.brandImage}
									alt={personalInfo.name}
									className="h-8 w-8 rounded-full "
								/>
								<span className="text-white font-bold text-xl tracking-tight">
									{contact.brandName}
								</span>
							</div>
							<p className="text-white/40 text-sm max-w-sm leading-relaxed mt-2">
								{contact.brandDescription}
							</p>
							<div className="flex items-center gap-2 text-white/30 text-xs font-mono mt-2">
								<MapPin size={14} />
								<span>{personalInfo.location}</span>
							</div>
						</div>

						{/* Links Columns */}
						<div className="md:col-span-7 grid grid-cols-2 gap-8 md:justify-items-end">
							{/* Sections */}
							<div className="flex flex-col gap-4 w-full md:w-auto">
								<h4 className="text-white font-medium text-sm tracking-wide">
									{contact.sectionsLabel}
								</h4>
								<div className="flex flex-col gap-3">
									{navigation.map((item) => (
										<a
											key={item.label}
											href={`#${item.sectionId}`}
											className="text-white/40 text-sm hover:text-white transition-colors"
										>
											{item.label}
										</a>
									))}
								</div>
							</div>

							{/* Socials */}
							<div className="flex flex-col gap-4 w-full md:w-auto">
								<h4 className="text-white font-medium text-sm tracking-wide">
									{contact.socialsLabel}
								</h4>
								<div className="flex flex-col gap-3">
									{contactSocialLinks.map((item) => (
										<a
											key={item.label}
											href={item.url}
											target="_blank"
											rel="noreferrer"
											className="group flex items-center justify-between text-white/40 text-sm hover:text-white transition-colors"
										>
											<span>{item.label}</span>
											<ArrowUpRight
												size={14}
												className="opacity-0 group-hover:opacity-100 transition-opacity"
											/>
										</a>
									))}
									<a
										href={`mailto:${personalInfo.email}`}
										className="group flex items-center justify-between text-white/40 text-sm hover:text-white transition-colors"
									>
										<span>{contact.emailLinkLabel}</span>
										<ArrowUpRight
											size={14}
											className="opacity-0 group-hover:opacity-100 transition-opacity"
										/>
									</a>
								</div>
							</div>
						</div>
					</div>
					<ParticleText className="text-2xl" text={contact.particleText} />
					{/* Copyright Bar */}
					<div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5 text-xs text-white/30 font-mono">
						<p>
							© {currentYear} {personalInfo.name}. {contact.copyrightText}
						</p>
						<div className="flex items-center gap-6">
							{contact.legalLinks.map((link) => (
								<a
									key={link.label}
									href={link.url}
									className="hover:text-white transition-colors"
								>
									{link.label}
								</a>
							))}
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
