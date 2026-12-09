import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex flex-col items-center justify-center pt-24 px-6 text-center">
      <span className="font-mono text-sm text-[#DB2777] font-semibold">404</span>
      <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-white">Page Not Found</h1>
      <p className="mt-3 text-sm sm:text-base text-[#C4B5FD] max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-btn text-white text-sm font-semibold shadow-[0_10px_28px_rgba(219,39,119,0.35)]"
      >
        <ArrowLeft className="w-4 h-4" />
        Return Home
      </Link>
    </div>
  );
}
