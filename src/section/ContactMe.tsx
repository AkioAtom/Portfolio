// import ParticleText from "@/components/ui/ParticleText";
// import {
// 	Mail,
// 	MapPin,
// 	Github,
// 	Linkedin,
// 	Twitter,
// 	type LucideIcon,
// } from "lucide-react";
import portfolioData, { getSocialLinks } from "@/data/portfolio";

// const SOCIAL_ICONS: Record<string, LucideIcon> = {
// 	github: Github,
// 	linkedin: Linkedin,
// 	twitter: Twitter,
// };

// function ContactMe() {
// 	const { personalInfo, contact } = portfolioData;
// 	const mailto = `mailto:${personalInfo.email}`;

// 	return (
// 		<section
// 			id="contact"
// 			className="relative min-h-full w-full flex items-center justify-center px-4 sm:px-6 my-5"
// 		>
// 			<div className="flex w-full max-w-272 mx-auto flex-col items-center text-center font-mono">
// 				{/* Heading */}
// 				<h2 className="text-xl md:text-6xl font-bold text-white">
// 					{contact.heading}
// 					<span className="text-red-500">{contact.headingAccent}</span>
// 				</h2>

// 				{/* Subtitle */}
// 				<p className="mt-6 text-white/50 md:text-xl max-w-2xl">
// 					{contact.description}
// 				</p>

// 				{/* Contact Info */}
// 				<div className="mt-16 flex flex-col gap-5 text-white/70">
// 					<div className="flex items-center justify-center gap-3">
// 						<Mail className="w-5 h-5 text-red-500" />

// 						<a
// 							href={mailto}
// 							className="hover:text-white transition-colors duration-300"
// 						>
// 							{personalInfo.email}
// 						</a>
// 					</div>

// 					<div className="flex items-center justify-center gap-3">
// 						<MapPin className="w-5 h-5 text-red-500" />
// 						<span>{personalInfo.location}</span>
// 					</div>
// 				</div>

// 				{/* Social Links */}
// 				<div className="mt-12 flex flex-wrap justify-center gap-4">
// 					{getSocialLinks(contact.socialLinkIds).map((link) => {
// 						const Icon = SOCIAL_ICONS[link.id];

// 						return (
// 							<a
// 								key={link.id}
// 								href={link.url}
// 								target="_blank"
// 								rel="noopener noreferrer"
// 								className="
// 							px-6 py-3
// 							rounded-xl
// 							border border-white/10
// 							bg-white/3
// 							text-white/70
// 							backdrop-blur-md
// 							hover:bg-white/6
// 							hover:text-white
// 							transition-all duration-300
// 							flex items-center gap-2
// 						"
// 							>
// 								{Icon && <Icon size={18} />}
// 								{link.label}
// 							</a>
// 						);
// 					})}
// 				</div>

// 				{/* CTA Button */}
// 				<a
// 					href={mailto}
// 					className="
// 						mt-14
// 						px-8 py-4
// 						rounded-2xl
// 						bg-red-500
// 						text-white
// 						font-medium
// 						flex items-center gap-3
// 						shadow-[0_0_30px_rgba(239,68,68,0.5)]
// 						hover:bg-red-400
// 						hover:scale-[1.02]
// 						transition-all duration-300
// 					"
// 				>
// 					<Mail size={20} />
// 					{contact.ctaLabel}
// 				</a>
// 			</div>
// 			<ParticleText className="text-2xl" text={personalInfo.handle} />
// 		</section>
// 	);
// }

// export default ContactMe;

import React from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Code2, Mail, FileText, MapPin } from "lucide-react";
import ParticleText from "@/components/ui/ParticleText";

export default function ContactMe() {
	const currentYear = new Date().getFullYear();

	return (
		<footer className="relative w-full bg-[#050505] overflow-hidden pt-24 pb-8 border-t border-white/5">
			{/* Background ambient glow */}
			<div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-white/[0.02] blur-[120px] rounded-full pointer-events-none" />

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col gap-20">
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
							<span>Available for opportunities</span>
						</div>

						<h2 className="text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight leading-[1.1]">
							Let's build <br />
							<span className="text-white/40">
								something great.
							</span>
						</h2>

						<a
							href="mailto:your.email@example.com"
							className="group flex items-center gap-3 text-xl sm:text-2xl text-white/80 hover:text-white transition-colors mt-4 border-b border-white/20 pb-2"
						>
							your.email@example.com
							<ArrowUpRight className="w-5 h-5 text-white/40 group-hover:text-red-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
						</a>

						<div className="flex flex-wrap items-center gap-4 mt-6">
							<a
								href="mailto:your.email@example.com"
								className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black font-medium hover:bg-white/90 transition-colors"
							>
								<Mail size={18} />
								Email me
							</a>
							<a
								href="/resume.pdf" // Update with your actual resume path
								target="_blank"
								className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors"
							>
								<FileText size={18} />
								Download Resume
							</a>
						</div>
					</motion.div>

					{/* Right: Visual Element (Resume/Image Stacks) */}
					<motion.div
						initial={{ opacity: 0, scale: 0.95 }}
						whileInView={{ opacity: 1, scale: 1 }}
						viewport={{ once: true }}
						transition={{ duration: 0.8, delay: 0.2 }}
						className="relative h-[300px] sm:h-[400px] w-full flex items-center justify-center lg:justify-end lg:pr-12"
					>
						{/* Abstract visual representation of your resume/image */}
						<div className="relative w-64 h-80 sm:w-72 sm:h-96">
							{/* Back Card (Resume) */}
							<div className="absolute top-0 right-0 w-full h-full bg-white rounded-2xl rotate-6 translate-x-4 -translate-y-4 shadow-2xl overflow-hidden border border-white/20">
								<div className="p-6 flex flex-col gap-3 opacity-30">
									<div className="h-4 w-1/2 bg-black/20 rounded" />
									<div className="h-2 w-full bg-black/10 rounded" />
									<div className="h-2 w-5/6 bg-black/10 rounded" />
									<div className="h-2 w-full bg-black/10 rounded" />
									<div className="mt-4 h-20 w-full bg-black/10 rounded" />
									<div className="h-2 w-full bg-black/10 rounded" />
									<div className="h-2 w-4/5 bg-black/10 rounded" />
								</div>
							</div>

							{/* Front Card (Profile Image) */}
							<div className="absolute bottom-0 left-0 w-full h-full bg-[#111] rounded-2xl -rotate-3 shadow-2xl overflow-hidden border border-white/10 group">
								<img
									src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" // Replace with your image
									alt="Harsh Kushwaha"
									className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
								/>
								<div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
								<div className="absolute bottom-4 left-4 right-4">
									<p className="text-white font-medium text-lg">
										Harsh Kushwaha
									</p>
									<p className="text-white/50 text-sm font-mono">
										Full-stack Developer
									</p>
								</div>
							</div>
						</div>
					</motion.div>
				</div>
				{/* Divider */}
				<div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
				{/* Bottom Section: Links & Footer */}
				<div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
					{/* Brand & Location */}
					<div className="md:col-span-5 flex flex-col gap-4">
						<div className="flex items-center gap-2">
							<div className="h-8 w-8 rounded-full bg-red-500/20 flex items-center justify-center border border-red-500/30">
								<Code2 size={16} className="text-red-400" />
							</div>
							<span className="text-white font-bold text-xl tracking-tight">
								HK.
							</span>
						</div>
						<p className="text-white/40 text-sm max-w-sm leading-relaxed mt-2">
							Building scalable backend systems and intuitive user
							interfaces. Always open to discussing new projects
							and opportunities.
						</p>
						<div className="flex items-center gap-2 text-white/30 text-xs font-mono mt-2">
							<MapPin size={14} />
							<span>Bhopal, Madhya Pradesh</span>
						</div>
					</div>

					{/* Links Columns */}
					<div className="md:col-span-7 grid grid-cols-2 gap-8 md:justify-items-end">
						{/* Sections */}
						<div className="flex flex-col gap-4 w-full md:w-auto">
							<h4 className="text-white font-medium text-sm tracking-wide">
								Sections
							</h4>
							<div className="flex flex-col gap-3">
								{["Work", "About", "Beyond", "Contact"].map(
									(item) => (
										<a
											key={item}
											href={`#${item.toLowerCase()}`}
											className="text-white/40 text-sm hover:text-white transition-colors"
										>
											{item}
										</a>
									),
								)}
							</div>
						</div>

						{/* Socials */}
						<div className="flex flex-col gap-4 w-full md:w-auto">
							<h4 className="text-white font-medium text-sm tracking-wide">
								Elsewhere
							</h4>
							<div className="flex flex-col gap-3">
								<a
									href="https://github.com"
									target="_blank"
									rel="noreferrer"
									className="group flex items-center justify-between text-white/40 text-sm hover:text-white transition-colors"
								>
									<span>GitHub</span>
									<ArrowUpRight
										size={14}
										className="opacity-0 group-hover:opacity-100 transition-opacity"
									/>
								</a>
								<a
									href="https://linkedin.com"
									target="_blank"
									rel="noreferrer"
									className="group flex items-center justify-between text-white/40 text-sm hover:text-white transition-colors"
								>
									<span>LinkedIn</span>
									<ArrowUpRight
										size={14}
										className="opacity-0 group-hover:opacity-100 transition-opacity"
									/>
								</a>
								<a
									href="https://leetcode.com"
									target="_blank"
									rel="noreferrer"
									className="group flex items-center justify-between text-white/40 text-sm hover:text-white transition-colors"
								>
									<span>LeetCode</span>
									<ArrowUpRight
										size={14}
										className="opacity-0 group-hover:opacity-100 transition-opacity"
									/>
								</a>
								<a
									href="mailto:your.email@example.com"
									className="group flex items-center justify-between text-white/40 text-sm hover:text-white transition-colors"
								>
									<span>Email</span>
									<ArrowUpRight
										size={14}
										className="opacity-0 group-hover:opacity-100 transition-opacity"
									/>
								</a>
							</div>
						</div>
					</div>
				</div>
				//{" "}
				<ParticleText className="text-2xl" text="AkioAtom" />
				{/* Copyright Bar */}
				<div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5 text-xs text-white/30 font-mono">
					<p>© {currentYear} Harsh Kushwaha. All rights reserved.</p>
					<div className="flex items-center gap-6">
						<a
							href="#"
							className="hover:text-white transition-colors"
						>
							Privacy Policy
						</a>
						<a
							href="#"
							className="hover:text-white transition-colors"
						>
							Terms of Service
						</a>
					</div>
				</div>
			</div>
		</footer>
	);
}
