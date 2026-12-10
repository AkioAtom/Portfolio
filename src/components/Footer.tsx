import portfolioData, { getSocialLinks } from "@/data/portfolio";

function Footer() {
	const { personalInfo, footer } = portfolioData;

	return (
		<div className="border-t border-white/20 p-5 text-white/30 text-sm font-mono mt-10 sm:mt-20 md:mt-50">
			<div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-0 sm:justify-between w-full max-w-272 mx-auto px-4 sm:px-6">
				<p className="text-center sm:text-left">2026 Harsh Kushwaha. All right reserved</p>
				<div className="flex gap-5">
					{getSocialLinks(footer.socialLinkIds).map((link) => (
						<button key={link.id}>{link.label}</button>
					))}
				</div>
			</div>
		</div>
	);
}
export default Footer;
