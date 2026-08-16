import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}

const baseClasses =
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-bold tracking-wide uppercase transition-colors min-h-11";

const variantClasses = {
  primary: "bg-coral text-white hover:bg-coral-dark",
  secondary: "border border-coral text-coral hover:bg-coral hover:text-white",
};

export function Button({ href, children, variant = "primary" }: ButtonProps) {
  return (
    <Link href={href} className={`${baseClasses} ${variantClasses[variant]}`}>
      {children}
    </Link>
  );
}
