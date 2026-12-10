import WhoIAm from "./about/WhoIAm";
import MyJourney from "./about/MyJourney";
import BeyondTheCode from "./about/BeyondTheCode";

function About() {
	const { personalInfo, about, education } = portfolioData;

	return (
		<section id="about" className="relative w-full py-16 sm:py-20 md:py-28">
			<div className="w-full max-w-272 mx-auto px-4 sm:px-6 flex flex-col gap-20 md:gap-28">
				{/* Section heading */}
				<div className="flex flex-col gap-5">
					<div className="flex items-center gap-4">
						<span className="h-px w-10 bg-red-500/70" />
						<p className="text-sm font-mono tracking-[0.25em] uppercase text-white/45">
							About
						</p>
					</div>

					<div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
						<div className="max-w-3xl">
							<h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
								A little about me
								<span className="text-red-500">.</span>
							</h2>
							<p className="mt-5 text-white/60 text-base sm:text-lg leading-relaxed max-w-2xl">
								The developer, the journey, and the person behind the screen.
							</p>
						</div>

						<div className="hidden lg:flex items-center gap-2 text-xs font-mono text-white/35">
							<span className="px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.02]">
								01 Who I Am
							</span>
							<span className="px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.02]">
								02 My Journey
							</span>
							<span className="px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.02]">
								03 Beyond the Code
							</span>
						</div>
					</div>
				</div>

				<div className="flex flex-col gap-20 md:gap-28">
					<WhoIAm />
					<div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
					<MyJourney />
					<div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
					<BeyondTheCode />
				</div>
			</div>
		</section>
	);
}

export default About;
