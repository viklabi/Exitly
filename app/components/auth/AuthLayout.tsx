import Link from "next/link";
import { Lock } from "lucide-react";
import Logo from "@/components/layout/Logo";

interface AuthLayoutProps {
  topPromptText: string;
  topLinkLabel: string;
  topLinkHref: string;
  brandPanel: React.ReactNode;
  children: React.ReactNode;
}

export default function AuthLayout({
  topPromptText,
  topLinkLabel,
  topLinkHref,
  brandPanel,
  children,
}: AuthLayoutProps) {
  return (
    <div className="min-h-screen bg-white text-slate-900 lg:grid lg:grid-cols-2">
      {/* Left Form Column */}
      <div className="flex min-h-screen flex-col justify-between px-5 py-6 sm:px-10 lg:px-14 lg:py-8">
        {/* Top Bar */}
        <div className="flex items-center justify-between">
          <Logo size="sm" />
          <p className="text-xs text-slate-500">
            <span className="hidden sm:inline">{topPromptText} </span>
            <Link
              href={topLinkHref}
              className="font-semibold text-brand hover:text-brand-hover"
            >
              {topLinkLabel}
            </Link>
          </p>
        </div>

        {/* Centered Form Content */}
        <div className="mx-auto my-10 w-full max-w-100">{children}</div>

        {/* Bottom Security & Legal Bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-5 text-[11px] text-slate-400 sm:flex-row">
          <span className="inline-flex items-center gap-1.5">
            <Lock className="h-3 w-3" />
            SOC 2 Type II · 256-bit encryption
          </span>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-slate-600">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-slate-600">
              Terms
            </Link>
            <Link href="/#faq" className="hover:text-slate-600">
              Help
            </Link>
          </div>
        </div>
      </div>

      {/* Right Brand Panel */}
      <div className="relative overflow-hidden bg-linear-to-br from-[#1E1B4B] via-[#231D63] to-[#110F2E] px-6 py-12 text-white sm:px-12 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:px-14">
        <div className="mx-auto w-full max-w-110">{brandPanel}</div>
      </div>
    </div>
  );
}
