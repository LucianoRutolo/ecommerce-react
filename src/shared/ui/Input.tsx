import { forwardRef, type ComponentPropsWithRef } from "react";
import { cn } from "../lib/cn";

interface InputProps extends ComponentPropsWithRef<"input"> {
  variant?: "default" | "filled" | "ghost";
  inputSize?: "sm" | "md" | "lg";
}

const variants = {
  default:
    "border border-neutral-300 bg-white focus:border-black",

  filled:
    "bg-neutral-100 border border-transparent focus:border-black",

  ghost:
    "border-b border-neutral-300 rounded-none px-0 focus:border-black",
};

const sizes = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-4 text-base",
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      variant = "default",
      inputSize: size = "md",
      className,
      ...props
    },
    ref
  ) => {
    return (
      <input
        ref={ref}
        className={cn(
          "w-full rounded-md outline-none transition-colors placeholder:text-neutral-400 disabled:cursor-not-allowed disabled:opacity-50",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";