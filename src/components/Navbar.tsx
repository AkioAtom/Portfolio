import { useState, useEffect } from "react";
import { motion } from "motion/react";
import portfolioData from "@/data/portfolio";

const NAV_ITEMS = portfolioData.navigation;

const NavButton = ({
	name,
	active = false,
	onClick,
}: {
	name: string;
	active?: boolean;
	onClick: () => void;
}) => {
	return (
		<button
			onClick={onClick}
			className={`
                relative z-10
                px-2 py-1
                rounded-2xl
                text-sm md:text-base
                transition-colors duration-300
                border
                ${
					active
						? "border-red-500/40 text-white"
						: "border-transparent text-white/60 hover:text-white hover:bg-white/3"
				}
            `}
		>
			{active && (
				<motion.div
					layoutId="activeNav"
					className="absolute inset-0 rounded-2xl bg-red-500/10"
					transition={{
						type: "spring",
						stiffness: 200,
						damping: 25,
					}}
				/>
			)}

			<span className="relative z-10">{name}</span>
		</button>
	);
};

const Navbar = () => {
	const [activeSection, setActiveSection] = useState(
		NAV_ITEMS[0]?.sectionId ?? "hero",
	);

	useEffect(() => {
		const observers: IntersectionObserver[] = [];

		NAV_ITEMS.forEach(({ sectionId }) => {
			const el = document.getElementById(sectionId);
			if (!el) return;

			const observer = new IntersectionObserver(
				(entries) => {
					entries.forEach((entry) => {
						if (entry.isIntersecting) {
							setActiveSection(sectionId);
						}
					});
				},
				{ rootMargin: "-40% 0px -55% 0px" },
			);

			observer.observe(el);
			observers.push(observer);
		});

		return () => observers.forEach((o) => o.disconnect());
	}, []);

	const handleNavClick = (sectionId: string) => {
		const el = document.getElementById(sectionId);

		if (el) {
			el.scrollIntoView({ behavior: "smooth" });
		}
	};

	return (
		<div className="fixed top-0 left-0 w-full z-50 px-4 py-2 flex justify-center">
			<div
				className="
                    w-full max-w-5xl
                    rounded-3xl
                    px-2
                    flex items-center justify-between
                "
			>
				{/* Left */}
				<div className="flex items-center">
					<div className="size-10 rounded-full bg-black-mat p-1 overflow-hidden flex items-center justify-center">
						<img
							src={portfolioData.personalInfo.logo}
							alt="Logo"
							className="w-full h-full object-contain"
						/>
					</div>
				</div>

				{/* Center */}
				<div className="hidden lg:flex items-center gap-2 bg-black-gradient p-2 rounded-full">
					{NAV_ITEMS.map((item) => (
						<NavButton
							key={item.label}
							name={item.label}
							active={item.sectionId === activeSection}
							onClick={() => handleNavClick(item.sectionId)}
						/>
					))}
				</div>

				{/* Right */}
				<button
					className="
                        px-2.5
                        py-1.5
                        rounded-full
                        bg-white-mat
                        text-black-mat
                        font-semibold
                    "
					onClick={() =>
						window.open(
							portfolioData.resume.navUrl,
							"_blank",
						)
					}
				>
					{portfolioData.resume.navLabel}
				</button>
			</div>
		</div>
	);
};

export default Navbar;
