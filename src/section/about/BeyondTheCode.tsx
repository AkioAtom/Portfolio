import { motion, useReducedMotion } from "motion/react";
import { Music2, MapPin, Users, Quote, Dumbbell, Heart } from "lucide-react";
import { beyondCodeConfig } from "./aboutData";

const cardBase =
	"rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md transition-all duration-300 hover:bg-white/[0.05] hover:border-white/20";

function BeyondTheCode() {
	const reduceMotion = useReducedMotion();
	const reveal = (delay = 0) => ({
		initial: reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
		whileInView: { opacity: 1, y: 0 },
		viewport: { once: true, margin: "-10% 0px" },
		transition: { duration: 0.55, ease: "easeOut" as const, delay },
	});

	const { intro, hobbies, sports, music, travel, communities, quote } = beyondCodeConfig;

	return (
		<div className="flex flex-col gap-8">
			<div className="flex flex-col gap-3 max-w-3xl">
				<p className="text-sm font-mono tracking-[0.25em] uppercase text-red-400/90">
					03 / {intro.eyebrow}
				</p>
				<h3 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
					{intro.title}
				</h3>
				<p className="text-white/55 text-base sm:text-lg leading-relaxed max-w-2xl">
					The interests and experiences that keep me balanced, creative, and curious.
				</p>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-6 xl:grid-cols-12 gap-4 md:gap-5 auto-rows-[minmax(120px,auto)]">
				{/* A. Personal Introduction */}
				<motion.article
					{...reveal(0)}
					className={`${cardBase} md:col-span-6 xl:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-6 overflow-hidden relative`}
				>
					<div className="absolute top-0 right-0 w-40 h-40 bg-red-500/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />
					<div className="inline-flex items-center gap-2 text-red-300/90 text-xs font-mono tracking-wide">
						<Heart size={14} />
						<span>Life outside the editor</span>
					</div>
					<div className="space-y-4 relative">
						<p className="text-2xl sm:text-3xl font-semibold text-white leading-snug">
							A person behind the projects.
						</p>
						<p className="text-white/65 leading-relaxed text-base sm:text-lg">
							{intro.description}
						</p>
					</div>
					<div className="flex items-center gap-3 text-white/35 text-sm font-mono">
						<span className="h-px flex-1 bg-white/10" />
						<span>always evolving</span>
					</div>
				</motion.article>

				{/* B. Hobbies (visual cards) */}
				<motion.article
					{...reveal(0.05)}
					className={`${cardBase} md:col-span-6 xl:col-span-7 p-6 sm:p-7 flex flex-col gap-5`}
				>
					<div className="flex items-end justify-between gap-4 flex-wrap">
						<div>
							<p className="text-white font-semibold text-lg">Hobbies</p>
							<p className="text-white/45 text-sm mt-1">
								Things I enjoy spending time on beyond tech.
							</p>
						</div>
						<span className="text-xs font-mono text-white/30">editable</span>
					</div>
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
						{hobbies.map((hobby) => (
							<div
								key={hobby.title}
								className="group relative overflow-hidden rounded-xl border border-white/10 bg-black/20 min-h-[180px] flex flex-col justify-end"
							>
								{hobby.image && (
									<img
										src={hobby.image}
										alt={hobby.title}
										loading="lazy"
										className="absolute inset-0 h-full w-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-[1.03]"
									/>
								)}
								<div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/10" />
								<div className="relative p-4 sm:p-5">
									<p className="text-white font-medium text-base">{hobby.title}</p>
									<p className="text-white/60 text-sm mt-1 leading-relaxed">
										{hobby.description}
									</p>
								</div>
							</div>
						))}
					</div>
				</motion.article>

				{/* C. Sports & Activities */}
				<motion.article
					{...reveal(0.1)}
					className={`${cardBase} md:col-span-3 xl:col-span-4 p-6 sm:p-7 flex flex-col gap-5`}
				>
					<div className="flex items-center gap-3">
						<div className="h-10 w-10 rounded-xl border border-white/10 bg-white/[0.04] flex items-center justify-center text-red-300">
							<Dumbbell size={18} />
						</div>
						<div>
							<p className="text-white font-semibold text-lg">{sports.title}</p>
							<p className="text-white/40 text-xs font-mono">energy & balance</p>
						</div>
					</div>
					<p className="text-white/60 text-sm leading-relaxed">{sports.description}</p>
					<div className="flex flex-wrap gap-2 mt-auto">
						{sports.items.map((item) => (
							<span
								key={item}
								className="px-3 py-1.5 rounded-full text-sm text-white/75 border border-white/10 bg-white/[0.03]"
							>
								{item}
							</span>
						))}
					</div>
				</motion.article>

				{/* D. Music */}
				<motion.article
					{...reveal(0.15)}
					className={`${cardBase} md:col-span-3 xl:col-span-4 p-6 sm:p-7 flex flex-col gap-5 relative overflow-hidden`}
				>
					<div className="absolute -bottom-6 -right-6 text-white/[0.03] pointer-events-none">
						<Music2 size={140} />
					</div>
					<div className="flex items-center gap-3">
						<div className="h-10 w-10 rounded-xl border border-white/10 bg-white/[0.04] flex items-center justify-center text-red-300">
							<Music2 size={18} />
						</div>
						<div>
							<p className="text-white font-semibold text-lg">{music.title}</p>
							<p className="text-white/40 text-xs font-mono">on repeat</p>
						</div>
					</div>
					<p className="text-white/60 text-sm leading-relaxed">{music.description}</p>
					<div className="space-y-2 mt-auto">
						<p className="text-xs uppercase tracking-[0.2em] text-white/35 font-mono">
							Genres / vibes
						</p>
						<div className="flex flex-wrap gap-2">
							{music.genres.map((genre) => (
								<span
									key={genre}
									className="px-3 py-1.5 rounded-lg text-sm text-white/75 border border-red-500/15 bg-red-500/[0.06]"
								>
									{genre}
								</span>
							))}
						</div>
					</div>
				</motion.article>

				{/* E. Travel & Exploration */}
				<motion.article
					{...reveal(0.2)}
					className={`${cardBase} md:col-span-6 xl:col-span-4 p-0 overflow-hidden flex flex-col min-h-[260px]`}
				>
					<div className="relative min-h-[260px] h-full flex flex-col justify-end group">
						{travel.image && (
							<img
								src={travel.image}
								alt="Travel and exploration"
								loading="lazy"
								className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-500 group-hover:scale-[1.03]"
							/>
						)}
						<div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10" />
						<div className="relative p-6 sm:p-7 flex flex-col gap-3">
							<div className="inline-flex items-center gap-2 text-red-300 text-xs font-mono tracking-wide">
								<MapPin size={14} />
								<span>explore more</span>
							</div>
							<p className="text-white font-semibold text-xl">{travel.title}</p>
							<p className="text-white/65 text-sm leading-relaxed max-w-sm">
								{travel.description}
							</p>
						</div>
					</div>
				</motion.article>

				{/* F. Communities & Extracurricular Activities */}
				<motion.article
					{...reveal(0.25)}
					className={`${cardBase} md:col-span-4 xl:col-span-7 p-6 sm:p-7 flex flex-col gap-5`}
				>
					<div className="flex items-center gap-3">
						<div className="h-10 w-10 rounded-xl border border-white/10 bg-white/[0.04] flex items-center justify-center text-red-300">
							<Users size={18} />
						</div>
						<div>
							<p className="text-white font-semibold text-lg">{communities.title}</p>
							<p className="text-white/45 text-sm mt-1">{communities.description}</p>
						</div>
					</div>
					<ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
						{communities.items.map((item) => (
							<li
								key={item}
								className="flex items-start gap-3 p-3 rounded-xl border border-white/5 bg-white/[0.02] text-sm text-white/65 leading-relaxed"
							>
								<span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-red-400/80 shrink-0" />
								<span>{item}</span>
							</li>
						))}
					</ul>
				</motion.article>

				{/* G. Personal Quote / Philosophy */}
				<motion.article
					{...reveal(0.3)}
					className={`${cardBase} md:col-span-2 xl:col-span-5 p-6 sm:p-7 flex flex-col justify-between gap-6 border-red-500/15 bg-gradient-to-br from-red-500/[0.07] to-white/[0.02]`}
				>
					<div className="flex items-center justify-between gap-4">
						<div className="h-10 w-10 rounded-xl border border-red-500/20 bg-red-500/10 flex items-center justify-center text-red-300">
							<Quote size={18} />
						</div>
						<span className="text-xs font-mono text-white/30">philosophy</span>
					</div>
					<blockquote className="space-y-4">
						<p className="text-xl sm:text-2xl text-white/90 leading-relaxed font-medium">
							“{quote.text}”
						</p>
						<footer className="text-sm text-white/45 font-mono">— {quote.author}</footer>
					</blockquote>
				</motion.article>
			</div>
		</div>
	);
}

export default BeyondTheCode;
