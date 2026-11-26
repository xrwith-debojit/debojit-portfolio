// The hero's 3D astronaut. Loaded lazily so three.js isn't part of the first download.
import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { easing } from "maath";
import { Suspense } from "react";
import { Astronaut } from "../components/Astronaut";
import Loader from "../components/Loader";

const PHONE_SCALE = 0.19;
const PHONE_Y = -0.45;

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

export default function HeroScene({ isMobile, isPhone, active = true }) {
  return (
    // `active` false = scrolled away: stop rendering frames until it comes back
    <Canvas camera={{ position: [0, 1, 3] }} frameloop={active ? "always" : "never"}>
      <Suspense fallback={<Loader />}>
        {/* Phones: smaller and lower, so it sits under the headline instead of over it */}
        <group position={isPhone ? [0, PHONE_Y, 0] : [0, 0, 0]}>
          <Float>
            <Astronaut scale={isPhone ? PHONE_SCALE : isMobile && 0.26} position={isMobile && [0, -1.5, 0]} />
          </Float>
        </group>
        <Rig />
      </Suspense>
    </Canvas>
  );
}
