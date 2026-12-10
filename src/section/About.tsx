import EducationCard from "@/components/ui/EducationCard";
import portfolioData from "@/data/portfolio";

function About() {
	const { personalInfo, about, education } = portfolioData;

	return (
		<div
			id="about"
			className="relative min-h-full my-37.5 z-10 px-4 sm:px-8 md:px-16 lg:px-62.5 py-12 sm:py-16 md:py-20 lg:py-25 flex flex-col gap-12 md:gap-16 lg:gap-24 mx-5 rounded-t-4xl"
		>
			{/* About Me Heading */}
			<div className="w-3xs relative inline-block px-6 sm:px-8 md:px-10 py-4 sm:py-5 md:py-6">
				<span className="absolute top-0 right-0 w-3 sm:w-4 h-3 sm:h-4 border-t-2 border-r-2 border-white"></span>
				<span className="absolute bottom-0 left-0 w-3 sm:w-4 h-3 sm:h-4 border-b-2 border-l-2 border-white"></span>

				<h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white font-[Doto]">
					{about.heading}
				</h2>
			</div>

			<div className="flex flex-col md:flex-row gap-10 items-center">
				{/* Left Section - Para */}
				<div className="w-full lg:w-[50%] flex flex-col items-center lg:items-start gap-8 lg:gap-10">
					{/* Image */}
					<div className="w-full flex justify-center">
						<img
							src={personalInfo.profileImage}
							className="
			w-48 sm:w-56 md:w-64
			rounded-full
			object-cover
			border border-white/10
		"
						/>
					</div>

					{/* About */}
					<div className="relative z-10 max-w-3xl">
						<p className="text-gray-300 text-base sm:text-lg leading-relaxed">
							{personalInfo.bio}
						</p>
					</div>

					{/* Stats Grid */}
					<div className="grid grid-cols-2 gap-4 w-full max-w-2xl">
						{about.stats.map((stat) => (
							<div
								key={stat.label}
								className="
								rounded-2xl
								border border-white/15
								bg-white/3
								backdrop-blur-md
								p-5
							"
							>
								<h3
									className={
										stat.isText
											? "text-xl font-semibold text-white"
											: "text-3xl font-bold text-white"
									}
								>
									{stat.value}
								</h3>

								<p className="text-white/50 text-sm mt-2">
									{stat.label}
								</p>
							</div>
						))}
					</div>
				</div>

				{/* Right Section - Education */}
				<div className="relative">
					<div className="absolute left-4.25 top-2 bottom-2 w-0.5 bg-linear-to-b from-red-500 from-60% via-red-500 via-80% to-transparent shadow-[0_0_20px_rgba(239,68,68,0.9)]" />
					<div className="flex flex-col gap-10">
						{education.map((item) => (
							<div key={item.standard} className="flex gap-6">
								<div className="w-10 flex justify-center pt-2 z-10">
									<div className="w-5 h-5 rounded-full border-2 border-red-500 bg-black shadow-[0_0_15px_rgba(239,68,68,0.9)]" />
								</div>
								<div className="flex-1">
									<EducationCard
										standard={item.standard}
										institute={item.institute}
										result={item.result}
										from={item.from}
										to={item.to}
									/>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}

export default About;
