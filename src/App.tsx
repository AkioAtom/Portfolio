import About from "./section/About";
import Hero from "./section/Hero";
import Navbar from "./components/Navbar";

// import Skill from "./section/Skill";
import Project from "./section/Project";
import ContactMe from "./section/ContactMe";
import Resume from "./section/Resume";
import Footer from "./components/Footer";
import Particles from "./components/ui/particles.background";
import Skill from "./section/Skill";

function App() {
	return (
		<div className="relative overflow-x-hidden">
			<div className="fixed inset-0 h-screen w-screen -z-10">
				<Particles
					className="fixed inset-0 -z-10 min-h-screen w-screen pointer-events-none bg-black"
					particleCount={200}
					particleSpread={10}
					speed={0.1}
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
				{/* <Resume /> */}
				<ContactMe />
				{/* <Footer /> */}
			</div>
		</div>
	);
}

export default App;



// import { useRef } from "react";
// import { motion, useScroll, useTransform } from "motion/react";

// import About from "./section/About";
// import Hero from "./section/Hero";
// import Navbar from "./components/Navbar";
// import Skill from "./section/Skill";
// import Project from "./section/Project";
// import ContactMe from "./section/ContactMe";
// import Resume from "./section/Resume";
// import Footer from "./components/Footer";
// import Particles from "./components/ui/particles.background";

// function App() {
// 	const containerRef = useRef(null);

// 	const sections = [
// 		{ id: "hero", component: <Hero /> },
// 		{ id: "about", component: <About /> },
// 		{ id: "skills", component: <Skill /> },
// 		{ id: "projects", component: <Project /> },
// 		{ id: "resume", component: <Resume /> },
// 		{ id: "contact", component: <ContactMe /> },
// 		{ id: "footer", component: <Footer /> },
// 	];

// 	const { scrollYProgress } = useScroll({
// 		target: containerRef,
// 	});

// 	const x = useTransform(scrollYProgress, [0, 1], ["0%", "-83.333%"]);

// 	return (
// 		<div className="relative bg-black overflow-clip">
// 			{/* Fixed Background */}
// 			<div className="fixed inset-0 h-screen w-screen z-0 pointer-events-none">
// 				<Particles
// 					className="absolute inset-0 min-h-screen w-screen bg-black"
// 					particleCount={200}
// 					particleSpread={10}
// 					speed={0.1}
// 					particleColors={["#ffffff"]}
// 					alphaParticles={false}
// 					particleBaseSize={100}
// 					sizeRandomness={1}
// 					cameraDistance={20}
// 					pixelRatio={1}
// 				/>
// 				<div className="absolute inset-0 bg-black/50" />
// 			</div>

// 			{/* Navbar */}
// 			<div className="fixed top-0 left-0 w-full z-50">
// 				<Navbar />
// 			</div>

// 			{/* Horizontal Scroll Container */}
// 			<div ref={containerRef} className="relative z-10 h-[700vh]">
// 				<div className="sticky top-0 h-screen overflow-hidden">
// 					<motion.div style={{ x }} className="flex h-full w-[700vw]">
// 						{sections.map((section) => (
// 							<section
// 								key={section.id}
// 								id={section.id}
// 								className="w-screen h-screen shrink-0 overflow-y-auto"
// 							>
// 								{section.component}
// 							</section>
// 						))}
// 					</motion.div>
// 				</div>
// 			</div>
// 		</div>
// 	);
// }

// export default App;
