import { OrbitControls, useGLTF } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";

import CanvasLoader from "../loader";
import { OffscreenObserver } from "../../hoc";

// Earth
const Earth = () => {
  // import earth scene
  const earth = useGLTF("./planet/scene.gltf");

  return (
    <primitive object={earth.scene} scale={2.5} position-y={0} rotation-y={0} />
  );
};

// Earth Canvas
const EarthCanvas = () => {
  return (
    <OffscreenObserver>
      <Canvas
        shadows={false}
        frameloop="always"
        dpr={[1, 1.5]}
        gl={{ powerPreference: "high-performance", preserveDrawingBuffer: true, antialias: false }}
        camera={{ fov: 45, near: 0.1, far: 200, position: [-4, 3, 6] }}
      >
        {/* Suspense show Canvas Loader on fallback */}
        <Suspense fallback={<CanvasLoader />}>
          <ambientLight intensity={0.8} />
          <OrbitControls
            autoRotate
            autoRotateSpeed={0.9}
            enableZoom={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />

          {/* Earth */}
          <Earth />
        </Suspense>
      </Canvas>
    </OffscreenObserver>
  );
};

export default EarthCanvas;
