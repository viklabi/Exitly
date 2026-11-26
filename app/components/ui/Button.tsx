import type { HTMLAttributes, ReactNode } from "react";
import Link from "next/link";

const VARIANT_CLASSES = {
  primary:
    "bg-[#4338CA] text-white hover:bg-[#3730A3] shadow-sm shadow-indigo-900/10 border border-transparent",
  secondary:
    "bg-white text-slate-900 border border-slate-200 hover:bg-slate-50 shadow-xs",
  ghost:
    "bg-transparent text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 border border-transparent",
  white:
    "bg-white text-slate-900 hover:bg-slate-50 shadow-sm border border-transparent",
  outlineLight:
    "bg-white/10 text-white border border-white/20 hover:bg-white/15",
} as const;

const SIZE_CLASSES = {
  sm: "h-9 px-3.5 text-xs rounded-lg gap-1.5",
  md: "h-11 px-5 text-sm rounded-xl gap-2",
  lg: "h-12 px-6 text-sm rounded-xl gap-2",
} as const;

type ButtonVariant = keyof typeof VARIANT_CLASSES;
type ButtonSize = keyof typeof SIZE_CLASSES;

interface ButtonProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  fullWidth = false,
  leftIcon,
  rightIcon,
  className = "",
  type = "button",
  disabled = false,
  ...props
}: ButtonProps) {
  const classes = [
    "inline-flex items-center justify-center font-medium transition-all duration-150 cursor-pointer disabled:opacity-50 disabled:pointer-events-none",
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.md,
    fullWidth ? "w-full" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <Link href={href} className={classes} aria-disabled={disabled || undefined} {...props}>
        {leftIcon && <span className="shrink-0">{leftIcon}</span>}
        <span>{children}</span>
        {rightIcon && <span className="shrink-0">{rightIcon}</span>}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes} {...props}>
      {leftIcon && <span className="shrink-0">{leftIcon}</span>}
      <span>{children}</span>
      {rightIcon && <span className="shrink-0">{rightIcon}</span>}
    </button>
  );
}
