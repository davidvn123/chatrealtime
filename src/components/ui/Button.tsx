// src/components/ui/Button.tsx
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "ghost" | "outline" | "destructive" | "secondary" | "link";
  size?: "default" | "sm" | "lg" | "icon";
  glow?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", glow = false, ...props }, ref) => {
    return (
      <button
        className={cn(
          "inline-flex items-center justify-center rounded-2xl font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-purple-500/50 disabled:pointer-events-none disabled:opacity-50",
          // Variant
          {
            "bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 shadow-xl hover:shadow-2xl transform hover:scale-105": variant === "default",
            "hover:bg-purple-100 dark:hover:bg-gray-800 text-purple-600 dark:text-purple-400": variant === "ghost",
            "border-2 border-purple-500 text-purple-600 hover:bg-purple-50 dark:hover:bg-gray-800": variant === "outline",
            "bg-red-600 text-white hover:bg-red-700": variant === "destructive",
            "bg-gray-200 text-gray-900 hover:bg-gray-300 dark:bg-gray-800 dark:text-white": variant === "secondary",
            "text-purple-600 underline-offset-4 hover:underline": variant === "link",
          },
          // Size
          {
            "h-14 px-8 text-lg": size === "default",
            "h-12 px-6 text-base": size === "lg",
            "h-10 px-4 text-sm": size === "sm",
            "h-12 w-12": size === "icon",
          },
          // Glow effect
          glow && "glow-purple shadow-2xl",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };