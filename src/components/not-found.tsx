import { Link } from "react-router-dom";
import { HiArrowLeft } from "react-icons/hi";

// Custom 404 Page matching portfolio theme
export const NotFound = () => {
  return (
    <main className="min-h-screen w-full bg-primary flex items-center justify-center px-6 py-16 relative overflow-hidden">
      <div className="card-3d rounded-3xl p-8 sm:p-12 max-w-lg w-full text-center space-y-5">
        <p className="text-[#00cea8] text-xs uppercase tracking-[0.28em] font-semibold">
          Error 404
        </p>
        <h1 className="text-white font-black text-4xl sm:text-5xl tracking-tight">
          Page Not Found
        </h1>
        <p className="text-secondary text-sm sm:text-base leading-relaxed">
          The page you are looking for does not exist or may have been moved.
        </p>
        <div className="pt-2">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#915eff] hover:bg-[#7e47ff] text-white text-sm sm:text-base font-semibold shadow-lg shadow-[#915eff]/25 transition-all hover:-translate-y-0.5"
          >
            <HiArrowLeft className="text-base" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </div>
    </main>
  );
};
