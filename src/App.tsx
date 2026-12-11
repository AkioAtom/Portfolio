import { MotionConfig, useReducedMotion } from "motion/react";
import About from "./section/About";
import Hero from "./section/Hero";
import Navbar from "./components/Navbar";
import Project from "./section/Project";
import ContactMe from "./section/ContactMe";
import Particles from "./components/ui/particles.background";
import Skill from "./section/Skill";

function App() {
	const reduceMotion = useReducedMotion();

	return (
		<MotionConfig reducedMotion="user">
		<div className="relative overflow-x-hidden">
			<div className="fixed inset-0 h-screen w-screen -z-10">
				<Particles
					className="particle-field fixed inset-0 -z-10 min-h-screen w-screen pointer-events-none bg-black"
					particleCount={200}
					particleSpread={10}
					speed={reduceMotion ? 0 : 0.1}
					particleColors={["#ffffff"]}
					alphaParticles={false}
					particleBaseSize={100}
					sizeRandomness={1}
					cameraDistance={20}
					pixelRatio={1}
				/>
				<div className="absolute inset-0 bg-black/50" />
			</div>
			<div className="relative z-10">
				<Navbar />
				<Hero />
				<About />
				<Skill />
				<Project />
				<ContactMe />
			</div>
		</div>
		</MotionConfig>
	);
}

export default App;
