import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

const baseStyles =
  "group inline-flex items-center justify-center gap-3 rounded-full px-6 py-3.5 text-[15px] font-bold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-green text-white hover:bg-green-dark hover:-translate-y-0.5",

  secondary:
    "bg-ink text-white hover:bg-green hover:-translate-y-0.5",

  ghost:
    "border border-[#dfe6e0] bg-white/75 text-ink backdrop-blur-[8px] hover:border-green/50 hover:text-green-dark hover:-translate-y-0.5",

  outline:
    "border border-ink/20 bg-transparent text-ink hover:border-green hover:bg-green hover:text-white hover:-translate-y-0.5",
};

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
}: ButtonProps) {
  const classes = `${baseStyles} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : undefined}
      >
        {children}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}