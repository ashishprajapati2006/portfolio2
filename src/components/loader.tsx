import { Html, useProgress } from "@react-three/drei";

// Loader while canvas (model) is loading
const Loader = () => {
  const { progress } = useProgress();

  return (
    <Html center>
      <div className="flex flex-col items-center justify-center gap-2 pointer-events-none select-none">
        <span className="canvas-loader" />
        <p className="text-xs sm:text-sm font-bold text-white mt-5 tracking-wider">
          {progress.toFixed(0)}%
        </p>
      </div>
    </Html>
  );
};

export default Loader;
