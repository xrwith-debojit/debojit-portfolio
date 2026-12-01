// Loaded lazily so three.js isn't needed before the loading screen's text paints.
import { Float } from "@react-three/drei";
import { Canvas, useThree } from "@react-three/fiber";
import { Suspense, useLayoutEffect, useRef, useState } from "react";
import { Astronaut } from "./Astronaut";

// The astronaut is framed for a square "box" of this size in the loading layout.
const BOX = 260;
// Extra drawing room under the box so nothing is clipped at its lower edge.
const BELOW = 16;

// The canvas is much bigger than the box (it reaches the top of the screen), so tell the
// camera to frame the box exactly as before and simply show more around it.
function FrameBox({ above }) {
  const camera = useThree((s) => s.camera);
  const size = useThree((s) => s.size);
  useLayoutEffect(() => {
    camera.manual = true; // stop R3F resetting the aspect ratio on resize
    camera.setViewOffset(BOX, BOX, (BOX - size.width) / 2, -above, size.width, size.height);
    camera.updateProjectionMatrix();
  }, [camera, size, above]);
  return null;
}

export default function LoadingAstronaut() {
  const anchor = useRef(null);
  const [area, setArea] = useState(null);

  // How far the box sits below the top of the screen, and how wide the screen is.
  useLayoutEffect(() => {
    const measure = () => {
      const el = anchor.current;
      if (!el) return;
      setArea({
        above: Math.ceil(Math.max(0, el.getBoundingClientRect().top)),
        width: Math.max(BOX, document.documentElement.clientWidth),
      });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <div ref={anchor} style={{ position: "relative", width: BOX, height: BOX }}>
      {area && (
        <div
          style={{
            position: "absolute",
            pointerEvents: "none",
            left: (BOX - area.width) / 2,
            top: -area.above,
            width: area.width,
            height: area.above + BOX + BELOW,
          }}
        >
          <Canvas camera={{ position: [0, 1, 3] }} style={{ pointerEvents: "none" }}>
            <FrameBox above={area.above} />
            <ambientLight intensity={1.2} />
            <pointLight position={[5, 5, 5]} color="#ffffff" intensity={1} />
            <pointLight position={[-3, 2, 2]} color="#7a57db" intensity={1.5} />
            <Suspense fallback={null}>
              <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
                {/* startY 10 = fully above the screen, so it drops in from the top */}
                <Astronaut scale={0.28} position={[0.3, -1.2, 0]} startY={10} />
              </Float>
            </Suspense>
          </Canvas>
        </div>
      )}
    </div>
  );
}
