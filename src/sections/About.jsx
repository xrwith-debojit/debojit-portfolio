import { useRef } from "react";
import Card from "../components/Card";
import CopyEmailButton from "../components/CopyEmailButton";
import { Frameworks } from "../components/Frameworks";
import { Globe } from "../components/globe";

const STACK = [
  ["XR / AR / VR", "Unity, AR Foundation, XR Interaction Toolkit"],
  ["3D & Spatial", "WebXR, Three.js, Blender"],
  ["Full-Stack", "MERN Stack, AngularJS, React Native"],
  ["AI Systems", "LLMs, LangChain, OpenAI APIs"],
];

const About = () => {
  const grid2Container = useRef();
  return (
    <section className="relative c-space section-spacing font-syne" id="about">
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
          {/* Phones: full-width justified intro + a 2-column grid of skill groups */}
          <div className="relative z-10 w-full md:w-[65%]">
            <p className="mb-2.5 text-xl font-semibold md:text-2xl">Tech Stack</p>
            <p className="mb-3.5 text-sm leading-relaxed text-neutral-400 text-justify hyphens-auto md:text-left md:hyphens-manual md:text-base">
              I develop immersive XR, AR, and VR applications using modern spatial computing tools and full-stack technologies:
            </p>
            <div className="grid grid-cols-2 gap-2 text-sm leading-relaxed md:block md:space-y-2.5 md:text-base">
              {STACK.map(([group, tools]) => (
                <div
                  key={group}
                  className="rounded-xl border border-white/10 bg-white/[0.05] p-2.5 md:rounded-none md:border-0 md:bg-transparent md:p-0"
                >
                  <span className="block text-[13px] font-bold text-white md:inline md:text-base">{group}:</span>
                  <span className="block mt-1 text-xs text-neutral-400 md:inline md:mt-0 md:ml-2 md:text-base">{tools}</span>
                </div>
              ))}
            </div>
          </div>
          {/* Phones: the wheel sits behind the text, faded, anchored to the bottom-right corner
              so only an arc shows. Desktop: unchanged, beside the text. */}
          <div className="pointer-events-none absolute -right-[11.5rem] -top-[9.5rem] w-[20rem] opacity-25 md:pointer-events-auto md:opacity-100 md:right-auto md:block md:inset-y-9 md:w-full md:h-full md:start-[50%] md:scale-125">
            <Frameworks />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
