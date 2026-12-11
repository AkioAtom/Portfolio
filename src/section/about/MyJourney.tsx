import { motion, useReducedMotion } from "motion/react";
import portfolioData from "@/data/portfolio";

function MyJourney() {
	const reduceMotion = useReducedMotion();
	const reveal = (delay = 0) => ({
		initial: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
		whileInView: { opacity: 1, y: 0 },
		viewport: { once: true, margin: "-10% 0px" },
		transition: { duration: 0.45, ease: "easeOut" as const, delay },
	});

	const { journey } = portfolioData.about;

	return (
		<div className="w-full">
			<div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
				{/* Left column */}
				<motion.div {...reveal(0)} className="lg:col-span-5 lg:pr-6">
					<h3 className="text-4xl sm:text-5xl font-semibold text-white leading-[1.05] tracking-tight">
						{journey.title}
					</h3>
					<p className="mt-3 text-white/45 text-sm sm:text-base leading-relaxed max-w-[16rem]">
						{journey.description}
					</p>
				</motion.div>

				{/* Right column */}
				<motion.div {...reveal(0.05)} className="lg:col-span-7">
					<div className="border-t border-white/10">
						{journey.milestones.map((milestone) => {
							const isCurrent = milestone.status === "current";
							const isUpcoming = milestone.status === "upcoming";

							return (
								<div
									key={milestone.id}
									className="grid grid-cols-[84px_minmax(0,1fr)] sm:grid-cols-[112px_minmax(0,1fr)] gap-3 sm:gap-6 py-4 sm:py-5 border-b border-white/10"
								>
									{/* Year / period */}
									<div className="pt-0.5">
										<p
											className={`text-xs sm:text-sm font-mono leading-relaxed ${
												isCurrent
													? "text-red-400/90"
													: "text-white/40"
											}`}
										>
											{milestone.period}
										</p>
										{isCurrent && (
											<span className="mt-2 inline-block text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-red-300/80">
												{journey.statusLabels.current}
											</span>
										)}
										{isUpcoming && (
											<span className="mt-2 inline-block text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-white/30">
												{journey.statusLabels.upcoming}
											</span>
										)}
									</div>

									{/* Content */}
									<div className="min-w-0">
										<div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
											<h4 className="text-base sm:text-lg font-medium text-white leading-snug">
												{milestone.title}
											</h4>
											<div> • </div>
											<h4 className="bg-red-400/40 py-0.5 px-2 rounded-full">
												{milestone.grade}
											</h4>
										</div>

										<p className="mt-1 text-sm text-white/45 leading-relaxed">
											{milestone.institution}
										</p>
									</div>
								</div>
							);
						})}
					</div>
				</motion.div>
			</div>
		</div>
	);
}

export default MyJourney;
