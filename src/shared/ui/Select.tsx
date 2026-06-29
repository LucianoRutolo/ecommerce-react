import { forwardRef, type ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";

interface SelectProps extends ComponentPropsWithRef<"select"> {
  variant?: "default" | "filled";
  selectSize?: "sm" | "md" | "lg";
}

const variants = {
  default:
    "border border-neutral-300 bg-white focus:border-black",

  filled:
    "bg-neutral-100 border border-transparent focus:border-black",
};

const sizes = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-4 text-base",
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      variant = "default",
      selectSize: size = "md",
      className,
      children,
      ...props
    },
    ref
  ) => {
    return (
      <select
        ref={ref}
        className={cn(
          "w-full rounded-md outline-none transition-colors disabled:cursor-not-allowed disabled:opacity-50",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </select>
    );
  }
);

Select.displayName = "Select";