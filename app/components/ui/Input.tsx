import type { InputHTMLAttributes, ReactNode } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  labelRight?: ReactNode;
  leftIcon?: ReactNode;
  error?: string;
}

export default function Input({
  id,
  label,
  labelRight,
  leftIcon,
  error,
  className = "",
  ...props
}: InputProps) {
  return (
    <div>
      {(label || labelRight) && (
        <div className="mb-1.5 flex items-center justify-between gap-2">
          {label && (
            <label
              htmlFor={id}
              className="block text-xs font-medium text-slate-700"
            >
              {label}
            </label>
          )}
          {labelRight && <div>{labelRight}</div>}
        </div>
      )}

      <div className="relative">
        {leftIcon && (
          <span className="pointer-events-none absolute inset-y-0 left-3.5 flex items-center text-slate-400">
            {leftIcon}
          </span>
        )}
        <input
          id={id}
          className={[
            "h-11 w-full rounded-xl border bg-white pr-3.5 text-sm text-slate-900 transition-all focus:outline-none focus:ring-2",
            leftIcon ? "pl-10" : "pl-3.5",
            error
              ? "border-rose-300 focus:ring-rose-500/15"
              : "border-slate-200 focus:ring-[#4338CA]/15",
            className,
          ]
            .filter(Boolean)
            .join(" ")}
          {...props}
        />
      </div>

      {error && <p className="mt-1 text-xs text-rose-600">{error}</p>}
    </div>
  );
}
