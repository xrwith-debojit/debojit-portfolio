// The hero's 3D astronaut. Loaded lazily so three.js isn't part of the first download.
import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { easing } from "maath";
import { Suspense } from "react";
import { Astronaut } from "../components/Astronaut";
import Loader from "../components/Loader";

function Rig() {
  return useFrame((state, delta) => {
    easing.damp3(
      state.camera.position,
      [state.mouse.x / 10, 1 + state.mouse.y / 10, 3],
      0.5,
      delta
    );
  });
}

export default function HeroScene({ isMobile, active = true }) {
  return (
    // `active` false = scrolled away: stop rendering frames until it comes back
    <Canvas camera={{ position: [0, 1, 3] }} frameloop={active ? "always" : "never"}>
      <Suspense fallback={<Loader />}>
        <Float>
          <Astronaut scale={isMobile && 0.26} position={isMobile && [0, -1.5, 0]} />
        </Float>
        <Rig />
      </Suspense>
    </Canvas>
  );
}
