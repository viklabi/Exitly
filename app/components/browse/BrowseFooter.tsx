import Link from "next/link";

export default function BrowseFooter() {
  return (
    <footer className="mt-16 border-t border-slate-200/80 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
        <p>© 2025 Exitly, Inc.</p>
        <div className="flex items-center gap-6">
          <Link href="/#how-it-works" className="hover:text-slate-900">
            Escrow
          </Link>
          <Link href="/privacy" className="hover:text-slate-900">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-slate-900">
            Terms
          </Link>
          <Link href="/#faq" className="hover:text-slate-900">
            Help
          </Link>
        </div>
      </div>
    </footer>
  );
}