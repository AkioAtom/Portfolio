import { motion, useReducedMotion } from "motion/react";
import { journeyMilestones } from "./aboutData";

function MyJourney() {
	const reduceMotion = useReducedMotion();
	const reveal = (delay = 0) => ({
		initial: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
		whileInView: { opacity: 1, y: 0 },
		viewport: { once: true, margin: "-10% 0px" },
		transition: { duration: 0.45, ease: "easeOut" as const, delay },
	});

	return (
		<div className="w-full">
			<div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
				{/* Left column */}
				<motion.div
					{...reveal(0)}
					className="lg:col-span-5 lg:pr-6"
				>
					<h3 className="text-4xl sm:text-5xl font-semibold text-white leading-[1.05] tracking-tight">
						Path
					</h3>
					<p className="mt-3 text-white/45 text-sm sm:text-base leading-relaxed max-w-[16rem]">
						Education, growth, and the road ahead.
					</p>
				</motion.div>

				{/* Right column */}
				<motion.div
					{...reveal(0.05)}
					className="lg:col-span-7"
				>
					<div className="border-t border-white/10">
						{journeyMilestones.map((milestone) => {
							const isCurrent = milestone.status === "current";
							const isUpcoming = milestone.status === "upcoming";
							const accentNote = milestone.achievements[0];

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
												Present
											</span>
										)}
										{isUpcoming && (
											<span className="mt-2 inline-block text-[10px] sm:text-[11px] font-mono uppercase tracking-wider text-white/30">
												Next
											</span>
										)}
									</div>

									{/* Content */}
									<div className="min-w-0">
										<div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
											<h4 className="text-base sm:text-lg font-medium text-white leading-snug">
												{milestone.title}
											</h4>
											{accentNote && (
												<span className="text-xs sm:text-sm text-red-400/85 leading-snug">
													{accentNote}
												</span>
											)}
										</div>

										<p className="mt-1 text-sm text-white/45 leading-relaxed">
											{milestone.institution}
										</p>

										<p className="mt-1.5 text-sm text-white/55 leading-relaxed max-w-2xl">
											{milestone.description}
										</p>

										{milestone.achievements.length > 1 && (
											<div className="mt-1.5 flex flex-col gap-1">
												{milestone.achievements.slice(1).map((item, i) => (
													<p
														key={i}
														className="text-xs sm:text-[13px] text-white/40 leading-relaxed"
													>
														<span className="text-red-400/60 mr-2">•</span>
														{item}
													</p>
												))}
											</div>
										)}

										{milestone.logo && (
											<div className="mt-3 h-8 w-8 rounded-md border border-white/10 bg-white/[0.03] p-1.5 flex items-center justify-center">
												<img
													src={milestone.logo}
													alt={`${milestone.institution} logo`}
													className="max-h-full max-w-full object-contain"
													loading="lazy"
												/>
											</div>
										)}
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
