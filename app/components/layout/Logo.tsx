import Link from "next/link";
import { TrendingUp } from "lucide-react";

export default function Logo({ href = "/", size = "md" }) {
  const iconBox = size === "sm" ? "h-7 w-7 rounded-lg" : "h-8 w-8 rounded-xl";
  const textClass = size === "sm" ? "text-base" : "text-lg";

  return (
    <Link href={href} className="inline-flex items-center gap-2.5 group">
      <span
        className={`flex items-center justify-center bg-[#4338CA] text-white shadow-xs transition-transform group-hover:scale-105 ${iconBox}`}
      >
        <TrendingUp className="h-4 w-4 stroke-[2.5]" />
      </span>
      <span className={`font-bold tracking-tight text-slate-900 ${textClass}`}>
        Exitly
      </span>
    </Link>
  );
}