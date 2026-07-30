import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center rounded transition-colors focus:outline-none focus:ring-2 focus:ring-tertiary font-heading tracking-[0.1em] font-bold";
    
    const variants = {
      primary: "bg-on-surface text-surface hover:bg-on-surface/90",
      secondary: "bg-surface-bright text-on-surface hover:bg-surface-variant",
      outline: "border border-surface-variant text-on-surface hover:bg-surface-bright",
      ghost: "text-on-surface-variant hover:text-on-surface hover:bg-surface-bright",
    };
    
    const sizes = {
      sm: "h-8 px-3 text-xs",
      md: "h-12 px-6 text-sm",
      lg: "h-14 px-8 text-base",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
