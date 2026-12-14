import { type ButtonHTMLAttributes, forwardRef } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:brightness-110",
  secondary:
    "border border-cyan-400/40 bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/25",
  ghost:
    "border border-white/10 bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white",
  danger:
    "border border-red-400/40 bg-red-500/15 text-red-200 hover:bg-red-500/25",
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", className = "", type = "button", ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={`inline-flex items-center justify-center gap-2 rounded-full px-5 py-2 text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 disabled:pointer-events-none disabled:opacity-50 ${VARIANT_STYLES[variant]} ${className}`}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";
