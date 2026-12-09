import Link from "next/link";
import { DCollectLogo } from "@/components/BrandLogo";
import { ArrowRightIcon } from "@/components/icons";

export default function NotFound() {
  return (
    <div className="min-h-72 py-16 flex-1 bg-white text-slate-900 flex flex-col items-center justify-center px-4 text-center">
      <div className="mb-6">
        <DCollectLogo />
      </div>
      <span className="font-mono text-xs uppercase tracking-[0.14em] text-blue-700 mb-2">
        404 · Page Not Found
      </span>
      <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 mb-3">
        This page could not be found.
      </h1>
      <p className="text-sm text-slate-600 max-w-md mb-8">
        The requested route does not exist inside the DCollect landing workspace.
      </p>
      <Link
        href="/"
        className="inline-flex h-10 items-center gap-2 rounded-lg bg-blue-700 px-5 text-sm font-medium text-white hover:bg-blue-800 transition-colors"
      >
        <span>Return to DCollect</span>
        <ArrowRightIcon className="w-4 h-4" />
      </Link>
    </div>
  );
}
