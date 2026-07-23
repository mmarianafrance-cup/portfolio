import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({
  children,
  className = "",
}: CardProps) {
  return (
    <div
      className={`
        rounded-2xl
        border border-slate-800
        bg-slate-900/50
        p-6
        backdrop-blur
        transition-all
        duration-300
        hover:-translate-y-2
        hover:border-cyan-500/50
        ${className}
      `}
    >
      {children}
    </div>
  );
}