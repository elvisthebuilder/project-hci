import React from "react";
import { cn } from "@/lib/utils/cn";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "secondary" | "outline" | "success" | "warning" | "accent";
  size?: "sm" | "md";
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = "default",
  size = "md",
  children,
  ...props
}) => {
  const variantStyles = {
    default: "bg-blue-50 text-blue-700 border-blue-200/60 font-medium",
    secondary: "bg-slate-100 text-slate-700 border-slate-200 font-medium",
    outline: "bg-transparent text-slate-700 border-slate-300",
    success: "bg-emerald-50 text-emerald-700 border-emerald-200/70 font-medium",
    warning: "bg-amber-50 text-amber-700 border-amber-200/70 font-medium",
    accent: "bg-indigo-50 text-indigo-700 border-indigo-200/60 font-medium",
  };

  const sizeStyles = {
    sm: "text-xs px-2 py-0.5 rounded-full border",
    md: "text-xs font-medium px-2.5 py-1 rounded-full border",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 transition-colors",
        variantStyles[variant],
        sizeStyles[size],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
};
