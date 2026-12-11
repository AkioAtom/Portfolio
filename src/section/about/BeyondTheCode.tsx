import { motion, useReducedMotion } from "motion/react";
import {
	Music2,
	Quote,
	Heart,
	Flag,
	Terminal,
	ExternalLink,
	ChevronRight,
	MonitorPlay,
} from "lucide-react";
import portfolioData from "@/data/portfolio";

// Reusable base class for the glassmorphism effect
const glassBase =
	"rounded-3xl bg-black-mat/60 border border-white/5 hover:border-white/20 transition-colors duration-300 overflow-hidden relative group";

function BeyondTheCode() {
	const reduceMotion = useReducedMotion();

	const reveal = (delay = 0) => ({
		initial: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 },
		whileInView: { opacity: 1, y: 0 },
		viewport: { once: true, margin: "-10% 0px" },
		transition: {
			duration: 0.7,
			ease: [0.21, 0.47, 0.32, 0.98] as const,
			delay,
		},
	});

	const { beyondCode } = portfolioData.about;
	const { intro, hobbies, f1, music, onePiece, linux, philosophy } = {
		intro: beyondCode,
		hobbies: beyondCode.hobbies.items,
		f1: beyondCode.f1,
		music: beyondCode.music,
		onePiece: beyondCode.onePiece,
		linux: beyondCode.linux,
		philosophy: beyondCode.philosophy,
	};

	return (
		<div className="flex flex-col gap-12 max-w-7xl mx-auto">
			{/* Section Heading */}
			<motion.div
				{...reveal(0)}
				className="flex flex-col gap-4 max-w-3xl"
			>
				<div className="flex items-center gap-3">
					<span className="h-px w-8 bg-red-500/50" />
					<p className="text-xs font-mono tracking-[0.2em] uppercase text-red-400">
						03 / {intro.eyebrow}
					</p>
				</div>
				<h3 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.1]">
					{intro.title}
				</h3>
				<p className="text-white/50 text-lg leading-relaxed max-w-2xl">
					{intro.description}
				</p>
			</motion.div>

			{/* Bento Grid Layout */}
			<div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 auto-rows-[minmax(180px,auto)]">
				{/* 1. Philosophy (Featured Large Card) */}
				<motion.article
					{...reveal(0.1)}
					className={`${glassBase} md:col-span-12 lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between  bg-linear-to-br from-white/5 to-transparent`}
				>
					<div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
						<Quote size={80} />
					</div>
					<div className="flex items-center gap-2 text-white/40 text-xs font-mono tracking-widest uppercase mb-12">
						<Heart size={14} />
						<span>{philosophy.label}</span>
					</div>
					<div className="relative z-10 space-y-6">
						<p className="text-2xl sm:text-3xl md:text-4xl font-medium text-white/90 leading-snug">
							“{philosophy.text}”
						</p>
						<div className="flex items-center gap-3">
							<div className="h-8 w-8 rounded-full bg-red-500/20 flex items-center justify-center">
								<div className="h-2 w-2 rounded-full bg-red-400" />
							</div>
							<p className="text-sm text-white/50 font-mono">
								— {philosophy.author}
							</p>
						</div>
					</div>
				</motion.article>

				{/* 2. Linux & Ricing (Tall Highlight Card) */}
				<motion.article
					{...reveal(0.2)}
					className={`${glassBase} md:col-span-12 lg:col-span-5 p-8 flex flex-col justify-between bg-linear-to-b from-[#1793D1]/10 to-transparent`}
				>
					<div className="flex items-center gap-3 mb-6">
						<div className="h-10 w-10 rounded-xl bg-[#1793D1]/20 flex items-center justify-center text-[#1793D1]">
							<Terminal size={20} />
						</div>
						<div>
							<p className="text-white font-semibold text-lg">
								{linux.title}
							</p>
							<p className="text-[#1793D1]/80 text-xs font-mono">
								{linux.eyebrow}
							</p>
						</div>
					</div>

					<p className="text-white/60 text-sm leading-relaxed mb-8">
						{linux.description}
					</p>

					<div className="mt-auto flex flex-col sm:flex-row items-center justify-between gap-6 pt-6">
						<div className="flex flex-col items-start gap-2">
							<span className="text-white/40 text-xs font-mono uppercase tracking-wider">
								{linux.currentSetupLabel}
							</span>
							<p className="text-white font-medium">
								{linux.tagline}
							</p>
						</div>
						{linux.dotfilesUrl && (
							<a
								href={linux.dotfilesUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="group/btn inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1793D1] text-[#fff] text-sm font-medium hover:bg-[#1793D1]/80 transition-colors"
							>
								{linux.dotfilesLabel}
								<ExternalLink
									size={14}
									className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
								/>
							</a>
						)}
					</div>
				</motion.article>

				{/* 3. Hobbies (Visual Split) */}
				<motion.article
					{...reveal(0.15)}
					className={`${glassBase} md:col-span-12 lg:col-span-8 p-0 flex flex-col md:flex-row`}
				>
					<div className="p-8 flex-1 flex flex-col justify-center">
						<p className="text-white font-semibold text-xl mb-2">
							{beyondCode.hobbies.title}
						</p>
						<p className="text-white/40 text-sm mb-8">
							{beyondCode.hobbies.description}
						</p>
						<div className="flex flex-col gap-4">
							{hobbies.map((hobby) => (
								<div
									key={hobby.title}
									className="group/item flex items-start gap-3 p-3 rounded-xl hover:bg-white/3 transition-colors"
								>
									<ChevronRight
										size={16}
										className="text-red-400/50 mt-1 shrink-0"
									/>
									<div>
										<p className="text-white/90 text-sm font-medium">
											{hobby.title}
										</p>
										<p className="text-white/40 text-xs mt-1 leading-relaxed">
											{hobby.description}
										</p>
									</div>
								</div>
							))}
						</div>
					</div>
					{hobbies[0]?.image && (
						<div className="hidden md:block w-2/5 relative overflow-hidden">
							<img
								src={hobbies[0].image}
								alt={hobbies[0].title}
								className="absolute inset-0 h-full w-full object-cover opacity-60 mix-blend-luminosity"
							/>
							<div className="absolute inset-0 bg-linear-to-r from-black/80 to-transparent" />
						</div>
					)}
				</motion.article>

				{/* 4. Music (Compact) */}
				<motion.article
					{...reveal(0.25)}
					className={`${glassBase} md:col-span-12 lg:col-span-4 p-8 flex flex-col justify-between`}
				>
					<div className="flex items-center justify-between mb-6">
						<div className="h-10 w-10 rounded-full bg-white/5 flex items-center justify-center text-white/70">
							<Music2 size={18} />
						</div>
						<div className="flex gap-2">
							{music.languages.map((lang) => (
								<span
									key={lang}
									className="text-[10px] uppercase tracking-wider font-mono px-2 py-1 rounded-md bg-white/5 text-white/40"
								>
									{lang}
								</span>
							))}
						</div>
					</div>
					<div>
						<p className="text-white font-semibold text-lg mb-2">
							{music.title}
						</p>
						<p className="text-white/50 text-sm leading-relaxed mb-6">
							{music.description}
						</p>
						{music.playlistUrl && (
							<a
								href={music.playlistUrl}
								target="_blank"
								rel="noopener noreferrer"
								className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors"
							>
								<MonitorPlay size={16} />
								{music.linkLabel}
							</a>
						)}
					</div>
				</motion.article>

				{/* 5. Formula 1 (Split with One Piece) */}
				<motion.article
					{...reveal(0.3)}
					className={`${glassBase} md:col-span-6 lg:col-span-6 p-0 relative min-h-80`}
				>
					{/* Abstract F1 Background linear */}
					<div className="absolute inset-0 bg-linear-to-br from-red-600/20 via-purple-600/10 to-blue-600/20" />
					<div className="absolute inset-0 bg-black/40" />

					<div className="relative p-8 h-full flex flex-col justify-between z-10">
						<div className="flex items-center gap-2 text-white/70 text-xs font-mono tracking-widest uppercase">
							<Flag size={14} />
							<span>{f1.label}</span>
						</div>

						<div className="mt-8 text-center">
							{f1.logoImage && (
								<img
									src={f1.logoImage}
									alt={f1.title}
									className="h-12 mx-auto mb-4 object-contain drop-shadow-lg"
								/>
							)}
							<p className="text-white font-medium">{f1.title}</p>
							<p className="text-white/60 text-xs mt-1">
								{f1.fanLine}
							</p>
						</div>

						<div className="mt-8 pt-4 text-center">
							<p className="text-white/80 text-sm italic font-serif">
								"{f1.catchphrase}"
							</p>
						</div>
					</div>
				</motion.article>

				{/* 6. One Piece (Now side-by-side with F1) */}
				<motion.article
					{...reveal(0.35)}
					className={`${glassBase} border border-white/10 md:col-span-6 lg:col-span-6 p-0 min-h-80 flex items-end`}
				>
					{onePiece.image && (
						<img
							src={onePiece.image}
							alt={onePiece.title}
							className="absolute inset-0 h-full w-full object-cover object-top opacity-50 group-hover:scale-105 transition-transform duration-1000"
						/>
					)}
					<div className="absolute inset-0 bg-linear-to-t from-black via-black/60 to-transparent" />

					<div className="relative p-8 w-full flex flex-col justify-end">
						<div className="flex items-center gap-2 text-red-400 text-xs font-mono tracking-widest uppercase mb-4">
							<span>✦</span>
							<span>{onePiece.label}</span>
						</div>
						<h4 className="text-3xl font-bold text-white mb-3">
							{onePiece.title}
						</h4>
						<blockquote className="text-white/70 text-sm leading-relaxed pl-4">
							“{onePiece.quote}”
						</blockquote>
					</div>
				</motion.article>
			</div>
		</div>
	);
}

export default BeyondTheCode;
