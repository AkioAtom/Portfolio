import { useState, useEffect } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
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

	const { theme, toggleTheme } = useTheme();
	const [open, setOpen] = useState(false);
	const { scrollYProgress } = useScroll();
	const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

	useEffect(() => {
		const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
		window.addEventListener("keydown", close);
		return () => window.removeEventListener("keydown", close);
	}, []);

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
			el.scrollIntoView();
		}
		setOpen(false);
	};

	return (
		<div className="fixed top-0 left-0 w-full z-50 px-4 py-2 flex justify-center bg-linear-to-b from-black/90 to-transparent">
			<motion.div
				aria-hidden
				style={{ scaleX: progress }}
				className="absolute inset-x-0 top-0 h-0.5 origin-left bg-red-500"
			/>
			<div
				className="
                    w-full max-w-272
                    rounded-3xl
                    px-2
                    flex items-center justify-between
                "
			>
				{/* Left */}
				<div className="flex items-center">
					<div className="size-10 rounded-full bg-[#1e2127] p-1 overflow-hidden flex items-center justify-center">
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
				<div className="flex items-center gap-2">
				<button
					className="size-10 grid place-items-center rounded-full bg-black-mat text-white transition-transform hover:scale-105 active:scale-95"
					aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
					onClick={toggleTheme}
				>
					{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
				</button>
				<button
					className="
                        transition-transform hover:scale-105 active:scale-95
                        px-2.5
                        py-1.5
                        rounded-full
                        bg-white-mat
                        text-black-mat
                        font-semibold
                    "
					onClick={() =>
						window.open(portfolioData.resume.navUrl, "_blank")
					}
				>
					{portfolioData.resume.navLabel}
				</button>
				<button
					className="lg:hidden size-10 grid place-items-center rounded-full bg-black-mat text-white"
					aria-label={open ? "Close menu" : "Open menu"}
					aria-expanded={open}
					onClick={() => setOpen(!open)}
				>
					{open ? <X size={20} /> : <Menu size={20} />}
				</button>
				</div>
			</div>
			<AnimatePresence>
				{open && (
					<motion.nav
						initial={{ opacity: 0, y: -12, scale: 0.97 }}
						animate={{ opacity: 1, y: 0, scale: 1 }}
						exit={{ opacity: 0, y: -12, scale: 0.97 }}
						transition={{ duration: 0.2, ease: "easeOut" }}
						className="lg:hidden absolute top-full inset-x-4 origin-top flex flex-col gap-1 rounded-3xl border border-white/10 bg-black-mat p-2"
					>
						{NAV_ITEMS.map((item) => (
							<button
								key={item.label}
								onClick={() => handleNavClick(item.sectionId)}
								className={`rounded-2xl px-4 py-3 text-left transition-colors ${item.sectionId === activeSection ? "bg-red-500/10 text-white" : "text-white/60"}`}
							>
								{item.label}
							</button>
						))}
					</motion.nav>
				)}
			</AnimatePresence>
		</div>
	);
};

export default Navbar;
