import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-[1200px] flex-col items-center justify-center px-5 text-center md:px-8 lg:px-12">
      <p className="font-mono text-12 uppercase tracking-[0.08em] text-text-3">
        404
      </p>
      <h1 className="mt-4 text-display font-semibold text-text">
        Page not found
      </h1>
      <p className="mt-4 max-w-[48ch] text-16 text-text-2">
        The page you requested does not exist.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-pill bg-text px-6 text-14 font-medium text-bg transition-transform duration-micro ease-standard hover:opacity-90 active:scale-[0.98]"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
        Back home
      </Link>
    </main>
  );
}
