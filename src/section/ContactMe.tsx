import ParticleText from "@/components/ui/ParticleText";
import {
	Mail,
	MapPin,
	Github,
	Linkedin,
	Twitter,
	type LucideIcon,
} from "lucide-react";
import portfolioData, { getSocialLinks } from "@/data/portfolio";

const SOCIAL_ICONS: Record<string, LucideIcon> = {
	github: Github,
	linkedin: Linkedin,
	twitter: Twitter,
};

function ContactMe() {
	const { personalInfo, contact } = portfolioData;
	const mailto = `mailto:${personalInfo.email}`;

	return (
		<section
			id="contact"
			className="relative min-h-full w-full flex items-center justify-center px-4 sm:px-6 my-5"
		>
			<div className="flex w-full max-w-272 mx-auto flex-col items-center text-center font-mono">
				{/* Heading */}
				<h2 className="text-xl md:text-6xl font-bold text-white">
					{contact.heading}
					<span className="text-red-500">{contact.headingAccent}</span>
				</h2>

				{/* Subtitle */}
				<p className="mt-6 text-white/50 md:text-xl max-w-2xl">
					{contact.description}
				</p>

				{/* Contact Info */}
				<div className="mt-16 flex flex-col gap-5 text-white/70">
					<div className="flex items-center justify-center gap-3">
						<Mail className="w-5 h-5 text-red-500" />

						<a
							href={mailto}
							className="hover:text-white transition-colors duration-300"
						>
							{personalInfo.email}
						</a>
					</div>

					<div className="flex items-center justify-center gap-3">
						<MapPin className="w-5 h-5 text-red-500" />
						<span>{personalInfo.location}</span>
					</div>
				</div>

				{/* Social Links */}
				<div className="mt-12 flex flex-wrap justify-center gap-4">
					{getSocialLinks(contact.socialLinkIds).map((link) => {
						const Icon = SOCIAL_ICONS[link.id];

						return (
							<a
								key={link.id}
								href={link.url}
								target="_blank"
								rel="noopener noreferrer"
								className="
							px-6 py-3
							rounded-xl
							border border-white/10
							bg-white/3
							text-white/70
							backdrop-blur-md
							hover:bg-white/6
							hover:text-white
							transition-all duration-300
							flex items-center gap-2
						"
							>
								{Icon && <Icon size={18} />}
								{link.label}
							</a>
						);
					})}
				</div>

				{/* CTA Button */}
				<a
					href={mailto}
					className="
						mt-14
						px-8 py-4
						rounded-2xl
						bg-red-500
						text-white
						font-medium
						flex items-center gap-3
						shadow-[0_0_30px_rgba(239,68,68,0.5)]
						hover:bg-red-400
						hover:scale-[1.02]
						transition-all duration-300
					"
				>
					<Mail size={20} />
					{contact.ctaLabel}
				</a>
			</div>
			<ParticleText className="text-2xl" text={personalInfo.handle} />
		</section>
	);
}

export default ContactMe;
