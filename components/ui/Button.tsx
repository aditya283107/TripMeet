"use client";

import clsx from "clsx";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "accent" | "outline";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  onClick,
  className,
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        "rounded-xl font-medium transition-all duration-200 flex items-center justify-center",

        // Sizes
        {
          "px-3 py-1 text-sm": size === "sm",
          "px-5 py-2 text-base": size === "md",
          "px-6 py-3 text-lg": size === "lg",
        },

        // Variants
        {
          // Primary
          "bg-primary text-white hover:bg-opacity-90":
            variant === "primary",

          // Accent
          "bg-accent text-white hover:bg-opacity-90":
            variant === "accent",

          // ✅ FIXED Outline (Dark Mode Visible)
          "border border-gray-300 text-gray-700 dark:text-white dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800":
            variant === "outline",
        },

        // Disabled
        {
          "opacity-50 cursor-not-allowed": disabled,
        },

        className
      )}
    >
      {children}
    </button>
  );
}