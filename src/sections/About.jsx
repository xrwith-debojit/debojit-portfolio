import { useRef } from "react";
import Card from "../components/Card";
import CopyEmailButton from "../components/CopyEmailButton";
import { Frameworks } from "../components/Frameworks";
import { Globe } from "../components/globe";
import { Particles } from "../components/Particles";

const About = () => {
  const grid2Container = useRef();
  return (
    <section className="relative c-space section-spacing font-syne" id="about">
      <Particles className="absolute inset-0 -z-10" quantity={120} ease={80} color="#ffffff" refresh />
      <div className="flex items-end gap-4 mb-0">
        <h2 className="text-heading">About Me</h2>
        <span className="mb-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-lavender/10 border border-lavender/20 text-lavender/70 tracking-widest">
          WHO I AM
        </span>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">
        {/* Grid 1 */}
        <div className="flex items-end grid-default-color grid-1">
          <img
            src="assets/coding-pov.png"
            alt="Code editor with C# scripts from an XR project"
            className="absolute scale-[1.75] -right-[5rem] -top-[1rem] md:scale-[3] md:left-50 md:inset-y-10 lg:scale-[2.5]"
          />
          <div className="z-10">
            <p className="headtext">Hi, I'm Debojit Ghosh</p>
            <p className="subtext">
              I'm an XR developer experienced in XR projects for Indian Defence Training focused on building immersive AR experiences, interactive 3D systems, and modern WebXR applications that bridge real and digital worlds. Proficient in Unity, AI integration, and cross-platform development.
            </p>
          </div>
          <div className="absolute inset-x-0 pointer-events-none -bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo" />
        </div>
        {/* Grid 2 */}
        <div className="grid-default-color grid-2">
          <div
            ref={grid2Container}
            className="flex items-center justify-center w-full h-full"
          >
            <p className="flex items-end text-4xl sm:text-5xl text-gray-500">
              CODE IS CRAFT
            </p>
            <Card
              style={{ rotate: "75deg", top: "30%", left: "20%" }}
              text="OpenXR"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-30deg", top: "60%", left: "45%" }}
              text="Three.js"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "90deg", bottom: "30%", left: "70%" }}
              text="AR Foundation"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "55%", left: "0%" }}
              text="Spatial Computing"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "20deg", top: "10%", left: "38%" }}
              text="Blender"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "30deg", top: "70%", left: "70%" }}
              image="assets/logos/csharp-pink.png"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "50%", left: "25%" }}
              image="assets/logos/unity.png"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-55deg", top: "5%", left: "10%" }}
              image="assets/logos/unreal.png"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-65deg", top: "50%", left: "10%" }}
              image="assets/logos/c++.png"
              containerRef={grid2Container}
            />
          </div>
        </div>
        {/* Grid 3 */}
        <div className="grid-black-color grid-3">
          <div className="z-10 w-[50%]">
            <p className="headtext">Time Zone</p>
            <p className="subtext">
              I'm based in Mars, and open to remote work worldwide.
            </p>
          </div>
          <figure className="absolute left-[30%] top-[10%]">
            <Globe />
          </figure>
        </div>
        {/* Grid 4 */}
        <div className="grid-special-color grid-4">
          <div className="flex flex-col items-center justify-center gap-4 size-full">
            <p className="text-center headtext">
              Let's build something immersive together.
            </p>
            <CopyEmailButton />
          </div>
        </div>
        {/* Grid 5 */}
        <div className="grid-default-color grid-5">
          {/* Phones: text full width, icons in their own space below it */}
          <div className="relative z-10 w-full md:w-[65%]">
            <p className="mb-2.5 text-xl font-semibold md:text-2xl">Tech Stack</p>
            <p className="mb-3.5 text-sm leading-relaxed text-neutral-400 md:text-base">
              I develop immersive XR, AR, and VR applications using modern spatial computing tools and full-stack technologies:
            </p>
            <div className="space-y-2.5 text-sm leading-relaxed md:text-base">
              <div>
                <span className="font-bold text-white">XR / AR / VR:</span>
                <span className="ml-2 text-neutral-400">Unity, AR Foundation, XR Interaction Toolkit</span>
              </div>
              <div>
                <span className="font-bold text-white">3D & Spatial:</span>
                <span className="ml-2 text-neutral-400">WebXR, Three.js, Blender</span>
              </div>
              <div>
                <span className="font-bold text-white">Full-Stack:</span>
                <span className="ml-2 text-neutral-400">MERN Stack, AngularJS, React Native</span>
              </div>
              <div>
                <span className="font-bold text-white">AI Systems:</span>
                <span className="ml-2 text-neutral-400">LLMs, LangChain, OpenAI APIs</span>
              </div>
            </div>
          </div>
          <div className="relative flex items-center h-[22rem] mt-2 -mb-4 md:block md:mt-0 md:mb-0 scale-90 md:absolute md:inset-y-9 md:w-full md:h-full md:start-[50%] md:scale-125">
            <Frameworks />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
