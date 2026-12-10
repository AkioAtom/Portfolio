import { ArrowRight} from "lucide-react";
import { SiGithub, SiLeetcode } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";

function Hero() {
	return (
		<div
			id="hero"
			className="relative min-h-screen w-full flex justify-center items-center px-4"
		>
			<div className="flex w-full max-w-272 mx-auto flex-col items-center">
				<h1 className="text-white/90 text-[80px] font-bold text-center leading-none m-0">
					Harsh Kushwaha
				</h1>
				<div className="text-white/40 text-[80px] font-bold leading-none -mt-1 text-center">
					Full Stack Developer
				</div>
				<p className="text-white/70 mb-4 mt-6 text-center lg:text-2xl px-4 w-full max-w-162.5">
					I build intuitive user interfaces and engineer scalable
					backend systems, turning ideas into reliable, user-focused
					digital experiences.
				</p>
				<div className="flex flex-col sm:flex-row items-center gap-5 font-medium pb-5">
					<button
						className="bg-red-500 py-3 px-4 rounded-full flex gap-2 whitespace-nowrap"
						onClick={() =>
							document
								.getElementById("contact")
								?.scrollIntoView({ behavior: "smooth" })
						}
					>
						Let's Connect <ArrowRight />
					</button>

					<button
						className="bg-black-gradient px-4 py-3 rounded-full text-white/80"
						onClick={() =>
							document
								.getElementById("projects")
								?.scrollIntoView({ behavior: "smooth" })
						}
					>
						What I've Crafted
					</button>
				</div>
				<div className="flex items-center gap-4">
					{/* GitHub */}
					<a
						href="https://github.com/AkioAtom"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="GitHub"
						className="w-11 h-11 flex items-center justify-center rounded-full bg-black-gradient text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
					>
						<SiGithub size={22} />
					</a>

					{/* LinkedIn */}
					<a
						href="https://www.linkedin.com/in/harsh-kushwaha-697ba3289/"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="LinkedIn"
						className="w-11 h-11 flex items-center justify-center rounded-full bg-black-gradient text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
					>
						<FaLinkedin size={22} />
					</a>

					{/* LeetCode */}
					<a
						href="https://leetcode.com/u/HarshK213/"
						target="_blank"
						rel="noopener noreferrer"
						aria-label="LeetCode"
						className="w-11 h-11 flex items-center justify-center rounded-full bg-black-gradient text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
					>
						<SiLeetcode size={22} />
					</a>
				</div>
			</div>
		</div>
	);
}

export default Hero;
