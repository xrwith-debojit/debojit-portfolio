// Loaded lazily so three.js isn't needed before the loading screen's text paints.
import { Float } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { Astronaut } from "./Astronaut";

export default function LoadingAstronaut() {
  return (
    <Canvas camera={{ position: [0, 1, 3] }}>
      <ambientLight intensity={1.2} />
      <pointLight position={[5, 5, 5]} color="#ffffff" intensity={1} />
      <pointLight position={[-3, 2, 2]} color="#7a57db" intensity={1.5} />
      <Suspense fallback={null}>
        <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
          <Astronaut scale={0.28} position={[0.3, -1.2, 0]} />
        </Float>
      </Suspense>
    </Canvas>
  );
}
