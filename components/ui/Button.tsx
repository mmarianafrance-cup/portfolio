import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  href?: string;
}

export default function Button({
  children,
  variant = "primary",
  href,
}: ButtonProps) {
  const styles = {
    primary:
      "bg-cyan-500 text-slate-950 hover:bg-cyan-400",
    secondary:
      "border border-slate-700 text-white hover:border-cyan-400 hover:text-cyan-400",
  };

  const className = `
    inline-flex items-center justify-center
    rounded-xl px-7 py-3
    font-semibold
    transition-all duration-300
    hover:scale-105
    ${styles[variant]}
  `;

  if (href) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  return (
    <button className={className}>
      {children}
    </button>
  );
}