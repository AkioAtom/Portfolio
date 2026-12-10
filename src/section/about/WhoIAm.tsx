import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { aboutConfig } from "./aboutData";

function CountUp({
	value,
	suffix = "",
	duration = 1.6,
}: {
	value: number;
	suffix?: string;
	duration?: number;
}) {
	const ref = useRef<HTMLSpanElement | null>(null);
	const isInView = useInView(ref, { once: true, margin: "-20% 0px" });
	const reduceMotion = useReducedMotion();
	const [display, setDisplay] = useState(0);

	useEffect(() => {
		if (!isInView) return;
		if (reduceMotion) {
			const id = requestAnimationFrame(() => setDisplay(value));
			return () => cancelAnimationFrame(id);
		}

		let frame = 0;
		const start = performance.now();
		const total = duration * 1000;

		const tick = (now: number) => {
			const progress = Math.min((now - start) / total, 1);
			// easeOutCubic
			const eased = 1 - Math.pow(1 - progress, 3);
			setDisplay(Math.round(eased * value));
			if (progress < 1) {
				frame = requestAnimationFrame(tick);
			}
		};

		frame = requestAnimationFrame(tick);
		return () => cancelAnimationFrame(frame);
	}, [isInView, value, duration, reduceMotion]);

	return (
		<span ref={ref} className="tabular-nums">
			{display}
			{suffix}
		</span>
	);
}

const cardBase =
	"rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-6 sm:p-7 transition-all duration-300 hover:bg-white/[0.05] hover:border-white/20";


type ContributionDay = {
	date: string;
	count: number;
	level: number;
};

type ContributionApiResponse = {
	total: Record<string, number>;
	contributions: ContributionDay[];
};

const LEVEL_COLORS = [
	"rgba(255,255,255,0.06)",
	"rgba(239,68,68,0.28)",
	"rgba(239,68,68,0.45)",
	"rgba(239,68,68,0.68)",
	"rgba(239,68,68,0.92)",
];

function GithubContributionGraph({ username }: { username: string }) {
	const [days, setDays] = useState<ContributionDay[] | null>(null);
	const [failed, setFailed] = useState(false);

	useEffect(() => {
		const controller = new AbortController();
		const load = async () => {
			try {
				const res = await fetch(
					`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
					{ signal: controller.signal },
				);
				if (!res.ok) throw new Error("Failed to load contributions");
				const data = (await res.json()) as ContributionApiResponse;
				if (!Array.isArray(data.contributions)) throw new Error("Invalid payload");
				setDays(data.contributions);
			} catch (err) {
				if ((err as Error).name === "AbortError") return;
				setFailed(true);
			}
		};
		load();
		return () => controller.abort();
	}, [username]);

	// Fallback to the image chart if the API is unavailable.
	if (failed) {
		return (
			<img
				src={`https://ghchart.rshah.org/ef4444/${username}`}
				alt={`${username}'s GitHub contribution graph`}
				className="w-full min-w-[680px] h-auto opacity-90"
				loading="lazy"
			/>
		);
	}

	// Loading skeleton
	if (!days) {
		return (
			<div className="w-full min-w-[680px] h-[112px] rounded-md bg-white/[0.02] animate-pulse" />
		);
	}

	const weeks: (ContributionDay | null)[][] = [];
	let week: (ContributionDay | null)[] = [];
	const firstDate = new Date(days[0].date + "T00:00:00Z");
	const startPad = firstDate.getUTCDay(); // 0=Sun
	for (let i = 0; i < startPad; i++) week.push(null);
	for (const day of days) {
		week.push(day);
		if (week.length === 7) {
			weeks.push(week);
			week = [];
		}
	}
	if (week.length) {
		while (week.length < 7) week.push(null);
		weeks.push(week);
	}

	const cell = 10;
	const gap = 3;
	const width = weeks.length * (cell + gap) - gap;
	const height = 7 * (cell + gap) - gap;

	return (
		<svg
			viewBox={`0 0 ${width} ${height}`}
			className="w-full min-w-[680px] h-auto block"
			role="img"
			aria-label={`${username}'s GitHub contribution graph`}
		>
			<title>{`${username}'s GitHub contributions`}</title>
			{weeks.map((w, x) =>
				w.map((day, y) => {
					if (!day) return null;
					const level = Math.max(0, Math.min(4, day.level ?? 0));
					return (
						<rect
							key={day.date}
							x={x * (cell + gap)}
							y={y * (cell + gap)}
							width={cell}
							height={cell}
							rx={2}
							ry={2}
							fill={LEVEL_COLORS[level]}
						>
							<title>{`${day.date}: ${day.count} contribution${day.count === 1 ? "" : "s"}`}</title>
						</rect>
					);
				}),
			)}
		</svg>
	);
}
function WhoIAm() {
	const reduceMotion = useReducedMotion();
	const reveal = (delay = 0) => ({
		initial: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
		whileInView: { opacity: 1, y: 0 },
		viewport: { once: true, margin: "-10% 0px" },
		transition: { duration: 0.55, ease: "easeOut" as const, delay },
	});

	const { intro, stats, currentlyLearning, githubUsername } = aboutConfig;
	const profileUrl = `https://github.com/${githubUsername}`;

	return (
		<div className="flex flex-col gap-8">
			<div className="flex flex-col gap-3 max-w-3xl">
				<p className="text-sm font-mono tracking-[0.25em] uppercase text-red-400/90">
					01 / {intro.eyebrow}
				</p>
				<h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
					{intro.title}
				</h3>
				<p className="text-white/55 text-base sm:text-lg leading-relaxed max-w-2xl">
					A snapshot of how I think, what I build, and what I'm growing into.
				</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-6 xl:grid-cols-12 gap-4 md:gap-5 items-start">
				{/* A. Developer Introduction */}
				<motion.article
					{...reveal(0)}
					className={`${cardBase} md:col-span-6 xl:col-span-7 flex flex-col justify-between gap-8`}
				>
					<div className="flex items-start justify-between gap-4">
						<div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-red-500/20 bg-red-500/10 text-red-300 text-xs font-mono tracking-wide">
							<Sparkles size={14} />
							<span>Developer mindset</span>
						</div>
						<span className="hidden sm:inline text-white/25 font-mono text-xs">
							/ about.me
						</span>
					</div>

					<div className="space-y-4">
						{intro.paragraphs.map((para, i) => (
							<p
								key={i}
								className="text-white/70 text-base sm:text-lg leading-relaxed"
							>
								{para}
							</p>
						))}
					</div>

					<div className="flex flex-wrap gap-2 pt-2">
						{intro.highlights.map((item) => (
							<span
								key={item}
								className="px-3 py-1.5 rounded-full text-sm text-white/75 border border-white/10 bg-white/[0.03]"
							>
								{item}
							</span>
						))}
					</div>
				</motion.article>

				{/* Right column: stats + currently learning */}
				<div className="md:col-span-6 xl:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-5 content-start">
					{stats.map((stat, index) => (
						<motion.article
							key={stat.label}
							{...reveal(0.05 + index * 0.05)}
							className="rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md p-5 transition-all duration-300 hover:bg-white/[0.05] hover:border-white/20 flex flex-col justify-between min-h-[140px]"
						>
							<p className="text-white/55 text-sm font-medium tracking-wide">
								{stat.label}
							</p>
							<div>
								<p className="text-3xl sm:text-4xl font-bold text-white leading-none">
									<CountUp value={stat.value} suffix={stat.suffix} />
								</p>
								<p className="mt-2.5 text-white/40 text-sm leading-relaxed">
									{stat.description}
								</p>
							</div>
						</motion.article>
					))}

					{/* E. Currently Learning */}
					<motion.article
						{...reveal(0.15)}
						className={`${cardBase} sm:col-span-2 flex flex-col gap-5`}
					>
						<div>
							<p className="text-white font-semibold text-lg">Currently Learning</p>
							<p className="text-white/45 text-sm mt-1">
								Technologies and concepts I'm actively exploring.
							</p>
						</div>
						<div className="flex flex-wrap gap-2.5">
							{currentlyLearning.map((item) => (
								<span
									key={item.name}
									className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-white/10 bg-black/20 text-sm text-white/80"
								>
									<span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
									<span>{item.name}</span>
									{item.note && (
										<span className="text-white/35 text-xs">/ {item.note}</span>
									)}
								</span>
							))}
						</div>
					</motion.article>
				</div>

				{/* G. GitHub Contribution Graph */}
				<motion.article
					{...reveal(0.25)}
					className={`${cardBase} md:col-span-6 xl:col-span-12 flex flex-col gap-5 overflow-hidden`}
				>
					<div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
						<div>
							<p className="text-white font-semibold text-lg">
								GitHub Contributions
							</p>
							<p className="text-white/45 text-sm mt-1">
								A real snapshot of my coding consistency on GitHub.
							</p>
						</div>
						<a
							href={profileUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors duration-300 font-mono"
						>
							@{githubUsername}
							<ArrowUpRight size={15} />
						</a>
					</div>

					<div className="w-full overflow-x-auto rounded-xl border border-white/5 bg-black/20 p-3 sm:p-4">
						<GithubContributionGraph username={githubUsername} />
					</div>
					<p className="text-xs text-white/30 font-mono">
						Live data from GitHub contributions.
					</p>
				</motion.article>
			</div>
		</div>
	);
}

export default WhoIAm;
