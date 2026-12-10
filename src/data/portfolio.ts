import portfolioJson from "./portfolio.json";
import type { PortfolioData, SocialLink } from "@/types/portfolio";

const portfolioData: PortfolioData = portfolioJson;

export const getSocialLinks = (ids: string[]): SocialLink[] =>
	ids
		.map((id) => portfolioData.socialLinks.find((link) => link.id === id))
		.filter((link): link is SocialLink => link !== undefined);

export default portfolioData;
