import { OrbitControls, Preload, useGLTF } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Component,
  type ErrorInfo,
  type ReactNode,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react";
import { FaChartBar, FaLaptopCode, FaRobot } from "react-icons/fa";
import { type Group, MathUtils } from "three";

import CanvasLoader from "../loader";
import { OffscreenObserver } from "../../hoc";

type ErrorBoundaryProps = {
  fallback: ReactNode;
  children: ReactNode;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

class CanvasErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("3D Computer Canvas error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

const WorkstationFallback = () => (
  <div className="w-full h-full flex items-center justify-center p-4">
    <div className="w-full max-w-md rounded-2xl card-3d p-6 text-center space-y-4">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-[#915eff]/15 border border-[#915eff]/40 flex items-center justify-center text-[#915eff]">
        <FaLaptopCode className="text-3xl" />
      </div>
      <div>
        <p className="text-white font-bold text-lg">
          Data Analytics &amp; AI/ML Workstation
        </p>
        <p className="text-secondary text-sm mt-1">
          Interactive BI dashboards, SQL pipelines, and intelligent ML models.
        </p>
      </div>
      <div className="flex justify-center gap-3 pt-1">
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black-200 border border-white/10 text-xs text-white-100">
          <FaChartBar className="text-[#00cea8]" /> Data Analytics
        </span>
        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black-200 border border-white/10 text-xs text-white-100">
          <FaRobot className="text-[#915eff]" /> AI / ML
        </span>
      </div>
    </div>
  </div>
);

function isWebGLAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl2") || canvas.getContext("webgl"))
    );
  } catch {
    return false;
  }
}

type ComputersProps = {
  isMobile: boolean;
  prefersReducedMotion: boolean;
};

// Computers 3D Mesh with subtle scroll-linked movement & continuous 3D float
const Computers = ({ isMobile, prefersReducedMotion }: ComputersProps) => {
  const computer = useGLTF("/desktop_pc/scene.gltf");
  const groupRef = useRef<Group>(null);

  useFrame((state) => {
    if (!groupRef.current || prefersReducedMotion) return;

    const t = state.clock.elapsedTime;
    const scrollRatio = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.2);
    const floatOffset = Math.sin(t * 1.15) * (isMobile ? 0.08 : 0.06);
    const targetRotY = scrollRatio * 0.35 + Math.sin(t * 0.6) * (isMobile ? 0.14 : 0.05);
    const targetRotZ = Math.cos(t * 0.8) * (isMobile ? 0.03 : 0.015);
    const targetPosY = -scrollRatio * 0.25 + floatOffset;

    groupRef.current.rotation.y = MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      0.06
    );
    groupRef.current.rotation.z = MathUtils.lerp(
      groupRef.current.rotation.z,
      targetRotZ,
      0.06
    );
    groupRef.current.position.y = MathUtils.lerp(
      groupRef.current.position.y,
      targetPosY,
      0.06
    );
  });

  return (
    <group ref={groupRef}>
      {/* Three.js r155+ physically-based lighting with explicit decay=0 */}
      <ambientLight intensity={1.1} />
      <hemisphereLight intensity={1.2} color="#ffffff" groundColor="#151030" />
      <directionalLight position={[10, 15, 10]} intensity={1.8} />
      <pointLight position={[0, 4, 2]} intensity={1.5} decay={0} />
      <spotLight
        position={[-15, 35, 10]}
        angle={0.25}
        penumbra={1}
        intensity={1.8}
        decay={0}
      />
      <primitive
        object={computer.scene}
        scale={isMobile ? 0.56 : 0.72}
        position={isMobile ? [0, -1.7, -0.6] : [0, -2.0, -0.8]}
        rotation={[-0.01, -0.25, -0.08]}
      />
    </group>
  );
};

useGLTF.preload("/desktop_pc/scene.gltf");

// Computer Canvas
const ComputersCanvas = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [webglReady, setWebglReady] = useState(true);

  useEffect(() => {
    setWebglReady(isWebGLAvailable());

    const mediaQuery = window.matchMedia("(max-width: 768px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsMobile(mediaQuery.matches);
    setPrefersReducedMotion(motionQuery.matches);

    const handleMediaQueryChange = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches);
    };
    const handleMotionChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(event.matches);
    };

    mediaQuery.addEventListener("change", handleMediaQueryChange);
    motionQuery.addEventListener("change", handleMotionChange);
    return () => {
      mediaQuery.removeEventListener("change", handleMediaQueryChange);
      motionQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  if (!webglReady) {
    return <WorkstationFallback />;
  }

  return (
    <CanvasErrorBoundary fallback={<WorkstationFallback />}>
      <OffscreenObserver>
        <Canvas
          frameloop={prefersReducedMotion ? "demand" : "always"}
          dpr={isMobile ? [1, 1.25] : [1, 1.5]}
          shadows={false}
          camera={{ position: [20, 3.5, 5], fov: isMobile ? 28 : 26 }}
          gl={{
            powerPreference: "high-performance",
            preserveDrawingBuffer: true,
            alpha: true,
            antialias: !isMobile,
          }}
          style={{
            width: "100%",
            height: "100%",
            touchAction: isMobile ? "pan-y" : "none",
          }}
        >
          <Suspense fallback={<CanvasLoader />}>
            <OrbitControls
              autoRotate={!prefersReducedMotion}
              autoRotateSpeed={0.75}
              enableZoom={false}
              enablePan={false}
              enableRotate={!isMobile}
              maxPolarAngle={Math.PI / 2}
              minPolarAngle={Math.PI / 2.4}
            />
            <Computers
              isMobile={isMobile}
              prefersReducedMotion={prefersReducedMotion}
            />
          </Suspense>

          <Preload all />
        </Canvas>
      </OffscreenObserver>
    </CanvasErrorBoundary>
  );
};

export default ComputersCanvas;
