import { useState, useEffect } from "react";
import { motion } from "motion/react";

const SECTION_IDS: Record<string, string> = {
	Home: "hero",
	About: "about",
	Skills: "skills",
	Projects: "projects",
	Contact: "contact",
};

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
	const [activeSection, setActiveSection] = useState("hero");

	useEffect(() => {
		const sectionIds = Object.values(SECTION_IDS);
		const observers: IntersectionObserver[] = [];

		sectionIds.forEach((id) => {
			const el = document.getElementById(id);
			if (!el) return;

			const observer = new IntersectionObserver(
				(entries) => {
					entries.forEach((entry) => {
						if (entry.isIntersecting) {
							setActiveSection(id);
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

	const navItems = Object.keys(SECTION_IDS);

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
							src="favicon.svg"
							alt="Logo"
							className="w-full h-full object-contain"
						/>
					</div>
				</div>

				{/* Center */}
				<div className="hidden lg:flex items-center gap-2 bg-black-gradient p-2 rounded-full">
					{navItems.map((name) => (
						<NavButton
							key={name}
							name={name}
							active={SECTION_IDS[name] === activeSection}
							onClick={() => handleNavClick(SECTION_IDS[name])}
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
							"https://github.com/HarshK213/Resume/blob/main/Harsh_Kushwaha_Resume.pdf",
							"_blank",
						)
					}
				>
					Resume
				</button>
			</div>
		</div>
	);
};

export default Navbar;
